export default class Termek {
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
        <div class="card" style="width:400px">
            <img class="card-img-top" src="${this.#obj.kep}" alt="">
            <div class="card-body">
            <h1 class="card-title">${this.#obj.nev}</h1>
            <p class="card-text">${this.#obj.leiras}</p>
            <p class="card-text">${this.#obj.ar}</p>
            <p class="card-text">${this.#obj.ertekeles}</p>
            <button type="button" class="btn btn-dark" id="${this.#index}">🛒</button>
            </div>
        </div>`;
    this.szuloElem.insertAdjacentHTML("beforeend", kod);
  }
  esemenykezelo() {
    const buttonElem = document.getElementById(`${this.#index}`);
    buttonElem.addEventListener("click", (event) => {
      console.log("event.target", event.target);
      console.log("this", this);
      this.sajatEsemeny();
    });
  }
  sajatEsemeny() {
    const event = new CustomEvent("termHozzaad", {
      detail: {
        nev: this.#obj.nev,
        ar: this.#obj.ar,
      },
    });
    window.dispatchEvent(event);
  }
}
