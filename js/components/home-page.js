customElements.define(
  "home-page",
  class extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
        <h1>Mega Excadrill ex Matchup Guide</h1>

        <div class="card">
      <h2>Deck List</h2>
      <p>
        <img
          src="css/current-60.JPG"
          alt="Deck List"
          style="width: calc(100%); max-width: none"
        />
      </p>
    </div>
    <div class="card">
      <h2>Possible Inclusions</h2>
      <p>
        <img
        class="card-img"
          src="https://images.pokemontcg.io/me1/173_hires.png"
          alt="Night Stretcher"
        />

        <img
        class="card-img"
          src="https://images.scrydex.com/pokemon/me2pt5-261/large"
          alt="Jamming Tower"
        />

        <img
        class="card-img"
          src="https://images.scrydex.com/pokemon/me2pt5-203/large"
          alt="Team Rocket's Factory"
        />

        <img
        class="card-img"
          src="https://images.scrydex.com/pokemon/me3-55/large"
          alt="M Skarmory EX"
        />

        <img
        class="card-img"
          src="https://images.pokemontcg.io/me1/114_hires.png"
          alt="3rd Boss's Orders"
        />

        <img
        class="card-img"
          src="https://images.pokemontcg.io/zsv10pt5/84_hires.png"
          alt="Pokégear"
        />

        <img
        class="card-img"
          src="https://images.pokemontcg.io/sv6/146_hires.png"
          alt="Community Center"
        />
      </p>
    </div>

    <div class="card">
      <h2>Possible Cuts</h2>
      <p>
        <img
        class="card-img"
          src="https://images.pokemontcg.io/me1/131_hires.png"
          alt="3rd Ultra Ball"
        />

        <img
        class="card-img"
          src="https://images.scrydex.com/pokemon/me5-46/large"
          alt="3rd Drilbur"
        />

        <img
        class="card-img"
          src="https://images.pokemontcg.io/me2/91_hires.png"
          alt="Jumbo Ice Cream"
        />
      </p>
    </div>

    <div class="card">
      <h2>Blind Starter Priorities</h2>
      <p>
        <img
        class='card-img'
          src="https://images.scrydex.com/pokemon/me5-46/large"
          alt="Drilbur"
        />
        
        <img
        class='card-img'
        src="https://images.pokemontcg.io/sv5/113_hires.png"
        alt="Beldum"
        />
        
        <img
        class='card-img'
        src="https://images.pokemontcg.io/zsv10pt5/67_hires.png"
        alt="Genesect"
        />
        
        <img
        class='card-img'
        src="https://images.scrydex.com/pokemon/me2pt5-142/large"
        alt="Fezindipiti ex"
        />
        <img
        class='card-img' src="https://images.pokemontcg.io/me2/27_hires.png" alt="Piplup" />

        <img
        class='card-img'
          src="https://images.pokemontcg.io/sv10/10_hires.png"
          alt="Shaymin"
        />
      </p>
    </div>

    <div class="card">
      <h2>General Tips</h2>

      <ul>
        <li>Go second whenever possible.</li>

        <li>
          Keep track of where cards are with Metang. You can stack Boss's
          Orders, Ultra Ball, and other important cards near the top of your
          deckin hopes of top decking or getting red carded.
        </li>

        <li>
          Consider your opponent's damage cap. Sometimes Mega Excadrill ex is
          relatively safe, sometimes it is in immediate danger. Be careful about
          how many multi-Prize Pokémon you bench.
        </li>

        <li>
          It is sometimes better to hold an Energy in hand than attach it if you
          only have one available, unless the attachment immediately advances
          your board or is likely to be replaced next turn through prizes or
          Fezandipiti ex.
        </li>

        <li>
          Often better to use energy recycler for 3ish energy than to wait for 5 and have the card get shuffled back into your deck.
        </li>

                <li>
We have moved Piplup lower in starter priority because you either don't want it or it is very important in a matchup.  Obviously if you don't have a supporter or drillbur, it is a good starter.        </li>
      </ul>
    </div>
      `;
    }
  },
);
