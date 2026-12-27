from __future__ import annotations

import re
from html.parser import HTMLParser
from pathlib import Path


ROOT = Path(__file__).resolve().parent
PAGES_DIRECTORY = ROOT / "pages"
PROJECTS_FILE = ROOT / "projects.js"
OUTPUT_FILE = ROOT / "available-pages.js"


class ProjectPageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.project_id: str | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag != "body":
            return
        attributes = dict(attrs)
        self.project_id = attributes.get("data-project")


def main() -> None:
    project_ids: list[str] = []
    for page in sorted(PAGES_DIRECTORY.glob("*.html")):
        parser = ProjectPageParser()
        parser.feed(page.read_text(encoding="utf-8"))
        if not parser.project_id:
            raise SystemExit(f"{page.name}: attribut body data-project manquant.")
        if not re.fullmatch(r"[a-z0-9-]+", parser.project_id):
            raise SystemExit(f"{page.name}: identifiant projet invalide.")
        if parser.project_id in project_ids:
            raise SystemExit(f"{page.name}: identifiant projet en double ({parser.project_id}).")
        project_ids.append(parser.project_id)

    metadata = PROJECTS_FILE.read_text(encoding="utf-8")
    known_ids = set(re.findall(r'\bid:\s*"([a-z0-9-]+)"', metadata))
    unknown_ids = sorted(set(project_ids) - known_ids)
    if unknown_ids:
        raise SystemExit(
            "Ajoutez les métadonnées de ces projets dans projects.js avant la génération : "
            + ", ".join(unknown_ids)
        )

    entries = ",\n  ".join(f'"{project_id}"' for project_id in project_ids)
    output = f"window.arluAvailableProjectIds = [\n  {entries}\n];\n"
    OUTPUT_FILE.write_text(output, encoding="utf-8")
    print(f"Catalogue généré : {len(project_ids)} page(s) disponible(s).")


if __name__ == "__main__":
    main()
