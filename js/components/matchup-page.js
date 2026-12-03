customElements.define(
  "matchup-page",
  class extends HTMLElement {
    connectedCallback() {
      const id = new URLSearchParams(location.search).get("id");
      const m = (window.MATCHUPS || []).find((x) => x.id === id) || {
        name: "Unknown Matchup",
        metaShare: "",
      };
      const gameplanHtml = m.gameplan
        .map((step) => `<li>${step}</li>`)
        .join("");

      const idealBoardHtml = m.idealBoard
        .map(
          (url) => `
      <img class="card-img" src="${url}">
    `,
        )
        .join("");
      const starterPriorityHtml = m["starter priority"]
        .map(
          (url) => `
      <img class="card-img" src="${url}">
    `,
        )
        .join("");

      this.innerHTML = `
<h1>${m.name}</h1>
<p.favorability>${m.favorability}</p>
<p>Meta Share: ${m.metaShare}</p>
<button
  id="openExampleDeck"
  class="btn"
>
  Example Decklist
</button>
<button
id="openDeck"
class="btn"
>
View My List
</button>
<div class="card">
  <h2>Starter Priority</h2>

  ${starterPriorityHtml}

</div>

<div class="card">
  <h2>Ideal Board</h2>

  ${idealBoardHtml}

</div>

<div class="card">
  <h2>Gameplan</h2>

<ul>
  ${gameplanHtml}
</ul>

</div>


`;
      this.querySelector("#openDeck").addEventListener("click", () => {
        document.getElementById("deckModal").open();
        document.querySelector(".modal-body img").src = "css/current-60.JPG";
      });
      this.querySelector("#openExampleDeck").addEventListener("click", () => {
        document.getElementById("deckModal").open();
        document.querySelector(".modal-body img").src = `css/${id}.png`;
      });
    }
  },
);
