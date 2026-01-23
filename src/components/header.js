import { navList } from "./navList.js";
import { mainLinks } from "../data/navigation.js";

export const renderHeader = () => {
  const headerHtml = `
    <div class="elHeader__container">
       <figure class="curtain__container">
            <img src="/assets/images/curtain-pattern.png" alt="" aria-hidden="true">
        </figure>
        <div class="navContainer">
            <figure class="logoContainer">
                <h1 class="logoContainer__title">
                  <img src="/assets/images/logo.png" alt="MonCiné" class="logoContainer__title--img">  
                </h1>
            </figure>
            
            <nav class="mainNav" aria-label="Menu principal">
              ${navList(mainLinks, "navBar")}
            </nav>
        </div>
    </div>
  `;

  const headerElement = document.querySelector(".elHeader");
  if (headerElement) {
    headerElement.innerHTML = headerHtml;
  }
};
