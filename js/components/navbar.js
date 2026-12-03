customElements.define(
  "site-navbar",
  class extends HTMLElement {
    connectedCallback() {
      const links = (window.MATCHUPS || [])
        .map((m) => `<a href='matchup.html?id=${m.id}'>${m.name}</a>`)
        .join("");
      this.innerHTML = `<div class='navbar'><a href='index.html' class='home-btn'><img src='css/mega_excadrill_sprite.png' alt='Mega Excadrill sprite'> Home</a><div class='dropdown'><button class='btn'><img id='vs-seeker' src='css/VS_Seeker.png' alt='VS Seeker sprite'>Matchups</button><div class='dropdown-content'>${links}</div></div></div>`;
    }
  },
);
