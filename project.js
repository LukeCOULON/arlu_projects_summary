const projectId = document.body.dataset.project;
const project = window.arluProjects.find((item) => item.id === projectId);
const main = document.querySelector("#project-main");

function addTextElement(parent, tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
}

function renderComingSoon(project) {
  document.title = `${project.name} — Projets ARLU`;
  document.querySelector('meta[name="description"]').content = project.summary;

  const section = document.createElement("section");
  section.className = "detail-hero";
  addTextElement(section, "p", "eyebrow", "Projet en préparation");
  addTextElement(section, "h1", "", project.name);
  addTextElement(section, "p", "detail-summary", project.description);
  addTextElement(section, "p", "eyebrow", "Bientôt disponible");
  const link = addTextElement(section, "a", "text-link text-link-secondary", "Retour aux projets");
  link.href = "../index.html";
  main.append(section);
}

function renderAvailabilityError(project) {
  document.title = `${project.name} — Projets ARLU`;
  const section = document.createElement("section");
  section.className = "not-found";
  addTextElement(section, "p", "eyebrow", "Vérification GitHub");
  addTextElement(section, "h1", "", project.name);
  addTextElement(section, "p", "detail-summary", "La disponibilité du dépôt ne peut pas être vérifiée pour le moment. Réessayez plus tard.");
  const link = addTextElement(section, "a", "text-link text-link-secondary", "Retour aux projets");
  link.href = "../index.html";
  main.append(section);
}

function renderNotFound() {
  document.title = "Projet introuvable — ARLU";
  const section = document.createElement("section");
  section.className = "not-found";
  addTextElement(section, "p", "eyebrow", "Catalogue ARLU");
  addTextElement(section, "h1", "", "Projet introuvable.");
  addTextElement(section, "p", "detail-summary", "Cette fiche n'existe pas dans le catalogue.");
  const link = addTextElement(section, "a", "text-link text-link-secondary", "Retour au catalogue");
  link.href = "../index.html";
  main.append(section);
}

function renderProject(project) {
  document.title = `${project.name} — Projets ARLU`;
  document.querySelector('meta[name="description"]').content = project.summary;

  const breadcrumb = document.createElement("nav");
  breadcrumb.className = "breadcrumbs";
  breadcrumb.setAttribute("aria-label", "Fil d’Ariane");
  const homeLink = addTextElement(breadcrumb, "a", "", "Tous les projets");
  homeLink.href = "../index.html";
  addTextElement(breadcrumb, "span", "", "/");
  addTextElement(breadcrumb, "span", "", project.name);
  main.append(breadcrumb);

  const hero = document.createElement("section");
  hero.className = "detail-hero";
  addTextElement(hero, "p", "eyebrow", project.category);
  addTextElement(hero, "h1", "", project.name);
  addTextElement(hero, "p", "detail-summary", project.description);
  const links = document.createElement("div");
  links.className = "detail-links";
  if (project.github) {
    const githubLink = addTextElement(links, "a", "text-link", "Voir sur GitHub ↗");
    githubLink.href = project.github;
    githubLink.target = "_blank";
    githubLink.rel = "noopener noreferrer";
  }
  const backLink = addTextElement(links, "a", "text-link text-link-secondary", "Retour aux projets");
  backLink.href = "../index.html";
  hero.append(links);
  main.append(hero);

  const content = document.createElement("section");
  content.className = "detail-content";
  const featureColumn = document.createElement("div");
  addTextElement(featureColumn, "h2", "", "Ce que le projet propose");
  const featureList = document.createElement("ul");
  featureList.className = "feature-list";
  project.features.forEach((feature) => addTextElement(featureList, "li", "", feature));
  featureColumn.append(featureList);

  const factsColumn = document.createElement("aside");
  addTextElement(factsColumn, "h2", "", "En bref");
  const facts = document.createElement("dl");
  facts.className = "project-facts";
  [
    ["Plateforme", project.platform],
    ["Technologies", project.technology],
    ["Dossier source", project.source]
  ].forEach(([label, value]) => {
    const row = document.createElement("div");
    addTextElement(row, "dt", "", label);
    addTextElement(row, "dd", "", value);
    facts.append(row);
  });
  factsColumn.append(facts);
  content.append(featureColumn, factsColumn);
  main.append(content);

  const installSection = document.createElement("section");
  installSection.className = "install-section";
  addTextElement(installSection, "p", "eyebrow", "Pour commencer");
  addTextElement(installSection, "h2", "", "Installation et commandes");
  addTextElement(installSection, "p", "install-requirements", project.requirements);
  const commandGrid = document.createElement("div");
  commandGrid.className = "command-grid";
  project.commands.forEach((command) => {
    const card = document.createElement("article");
    card.className = "command-card";
    const heading = document.createElement("div");
    heading.className = "command-heading";
    addTextElement(heading, "h3", "", command.label);
    addTextElement(heading, "span", "command-platform", command.platform);
    const codeBlock = document.createElement("pre");
    const code = document.createElement("code");
    code.textContent = command.command;
    codeBlock.append(code);
    card.append(heading, codeBlock);
    commandGrid.append(card);
  });
  installSection.append(commandGrid);
  main.append(installSection);
}

if (!project) {
  renderNotFound();
} else if (project.githubAvailabilityUrl) {
  const loading = document.createElement("section");
  loading.className = "detail-hero";
  addTextElement(loading, "p", "eyebrow", "Projet en préparation");
  addTextElement(loading, "h1", "", project.name);
  addTextElement(loading, "p", "detail-summary", "Vérification de la disponibilité sur GitHub…");
  main.append(loading);

  fetch(project.githubAvailabilityUrl, {
    headers: { Accept: "application/vnd.github+json" }
  }).then((response) => {
    main.replaceChildren();
    if (response.status === 404) {
      renderComingSoon(project);
    } else if (response.ok) {
      renderProject(project);
    } else {
      renderAvailabilityError(project);
    }
  }, () => {
    main.replaceChildren();
    renderAvailabilityError(project);
  });
} else {
  renderProject(project);
}
