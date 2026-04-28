export default class AdminTermek {
  #obj = {};
  #index = 0;
  constructor(obj = { nev, leiras, kep, ar, ertekeles }, index, szuloElem) {
    this.szuloElem = szuloElem;
    this.#index = index;
    this.#obj = obj;
    this.megjelenit();
    this.esemenykezelo();
  }
  megjelenit() {
    let kod = `
        <div class=".container-fluid">
            <div class="card-body">
            <h1 class="card-title">${this.#obj.nev}</h1>
            <p class="card-text">${this.#obj.leiras}</p>
            <p class="card-text">${this.#obj.ar}</p>
            <button type="button" class="btn btn-dark" id="ad-${this.#index}">💕</button>
            <button type="button" class="btn btn-dark" id="torol-${this.#index}">🤬</button>
            </div>
        </div>`;
    this.szuloElem.insertAdjacentHTML("beforeend", kod);
  }

  esemenykezelo() {
    const adElem = document.getElementById(`ad-${this.#index}`);
    const torolElem = document.getElementById(`torol-${this.#index}`);
    adElem.addEventListener("click", (event) => {
      console.log("event.target", event.target);
      console.log("this", this);
      this.adEsemeny();
    });
    torolElem.addEventListener("click", (event) => {
      console.log("event.target", event.target);
      console.log("this", this);
      this.torolEsemeny();
    });
  }
  adEsemeny() {
    const event = new CustomEvent("termHozzaad", {
      detail: {
        nev: this.#obj.nev,
        ar: this.#obj.ar,
      },
    });
    window.dispatchEvent(event);
  }
  torolEsemeny() {
    const event = new CustomEvent("termTorol", {
      detail: {
        index: this.#index,
        nev: this.#obj.nev,
      },
    });
    window.dispatchEvent(event);
  }
}
