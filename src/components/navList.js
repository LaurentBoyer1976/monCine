// On utilise 'navList' (camelCase) pour la cohérence
export const navList = (links, listClass) => {
  const currentPath = window.location.pathname;

  return `
    <ul class="${listClass}">
      ${links
        .map(
          (link) => `
        <li class="${listClass}__item">
          <a href="${link.href}" 
             class="${listClass}__link ${currentPath.includes(link.href) ? "is-active" : ""}">
             ${link.name}
          </a>
        </li>
      `,
        )
        .join("")}
    </ul>
  `;
};
