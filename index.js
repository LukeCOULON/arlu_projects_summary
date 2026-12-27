const grid = document.querySelector("#project-grid");
const search = document.querySelector("#project-search");
const count = document.querySelector("#project-count");
const emptyState = document.querySelector("#empty-state");
const availablePageIds = new Set(window.arluAvailableProjectIds);
const availableProjects = window.arluProjects.filter((project) => availablePageIds.has(project.id));

function renderProjects(query = "") {
  const normalizedQuery = query.trim().toLocaleLowerCase("fr");
  const filteredProjects = availableProjects.filter((project) => {
    const searchableText = `${project.name} ${project.category} ${project.summary}`.toLocaleLowerCase("fr");
    return searchableText.includes(normalizedQuery);
  });

  grid.replaceChildren();
  filteredProjects.forEach((project) => {
    const link = document.createElement("a");
    link.className = "project-card";
    link.href = project.page;
    link.setAttribute("aria-label", `Découvrir ${project.name}`);

    const topLine = document.createElement("div");
    topLine.className = "card-topline";
    const number = document.createElement("span");
    number.className = "card-number";
    number.textContent = String(availableProjects.indexOf(project) + 1).padStart(2, "0");
    const category = document.createElement("span");
    category.className = "card-category";
    category.textContent = project.category;
    topLine.append(number, category);

    const title = document.createElement("h3");
    title.textContent = project.name;
    const summary = document.createElement("p");
    summary.textContent = project.summary;

    const linkRow = document.createElement("span");
    linkRow.className = "card-link-row";
    const linkLabel = document.createElement("span");
    linkLabel.textContent = "Découvrir le projet";
    const arrow = document.createElement("span");
    arrow.className = "card-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    linkRow.append(linkLabel, arrow);

    link.append(topLine, title, summary, linkRow);
    grid.append(link);
  });

  count.textContent = `${filteredProjects.length} projet${filteredProjects.length > 1 ? "s" : ""}`;
  emptyState.hidden = filteredProjects.length !== 0;
}

search.addEventListener("input", () => renderProjects(search.value));
renderProjects();
