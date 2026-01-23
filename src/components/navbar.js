// src/components/Navbar.js
export const renderNavbar = (links, baseClass, direction = "horizontal") => {
  // On crée la classe de modificateur pour le CSS (ex: navBar--vertical)
  const modifierClass =
    direction === "vertical" ? `${baseClass}--vertical` : "";

  return `
    <nav class="${baseClass} ${modifierClass}" aria-label="Navigation ${baseClass}">
      <ul class="${baseClass}__list">
        ${links
          .map(
            (link) => `
          <li class="${baseClass}__item">
            <a href="${link.href}" class="${baseClass}__link">${link.name}</a>
          </li>
        `,
          )
          .join("")}
      </ul>
    </nav>
  `;
}; // src/components/Navbar.js

export const renderNavbar = (links, baseClass, direction = "horizontal") => {
  // On crée la classe de modificateur pour le CSS (ex: navBar--vertical)
  const modifierClass =
    direction === "vertical" ? `${baseClass}--vertical` : "";

  return `
    <nav class="${baseClass} ${modifierClass}" aria-label="Navigation ${baseClass}">
      <ul class="${baseClass}__list">
        ${links
          .map(
            (link) => `
          <li class="${baseClass}__item">
            <a href="${link.href}" class="${baseClass}__link">${link.name}</a>
          </li>
        `,
          )
          .join("")}
      </ul>
    </nav>
  `;
};
