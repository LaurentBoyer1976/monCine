// src/components/Footer.js
import { renderNavbar } from "./Navbar.js";
import { mainLinks, socialLinks } from "../data/navigation.js";

export const renderFooter = () => {
  const footerElement = document.querySelector(".elFooter");
  if (!footerElement) return;

  footerElement.innerHTML = `
    <div class="elFooter__container">
      <div class="elFooter__column">        
        ${renderNavbar(mainLinks, "navFooter", "Menu du bas")}
      </div>

      <div class="elFooter__column">
        ${renderNavbar(socialLinks, "navSocial", "Réseaux sociaux")}
      </div>
      
      <div class="elFooter__address">
        <p>13 AVENUE DU PETIT CHEMIN, 64240 HASPARREN</p>
      </div>
    </div>
  `;
};
