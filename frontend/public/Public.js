import Termek from "./Termek.js";
import { kosarLista } from "../kosarLista.js";

export default class Public {
  #lista = [];
  constructor(lista, szuloElem) {
    this.#lista = lista;
    this.szuloElem = szuloElem;
    //this.szuloElem.innerHTML = "";
    this.megjelenit();
  }

  megjelenit() {
    const containerElem = document.getElementsByClassName("container");
    let kod = `<nav class="navbar navbar-expand-lg navbar-light fixed-top">
        <div class="container-fluid d-flex align-items-center gap-3">
        <a class="navbar-brand" href="#">
            <img src="forras/meatballs.png" alt="logo"><br>
        </a>
        
        <div class="d-flex gap-3 mx-auto">
        <a href="admin.html" class="btn btn-outline-primary">Admin</a>
        <a href="index.html" class="btn btn-primary">Főoldal</a>
    </div>
        <button type="button" class="btn btn-warning ms-auto" id="kosar">
            🛒
        </button>
        </div>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
            </button>
        </div>
        </nav>`;
    containerElem[0].insertAdjacentHTML("beforeend", kod);
    const kosarGomb = document.getElementById("kosar");
    let szamlalo = 0;
    kosarGomb.addEventListener("click", (event) => {
      const kosarGomb = document.querySelector(".navbar-brand");
      if (szamlalo % 2 == 0) {
        let kod = "";
        for (let index = 0; index < kosarLista.length; index++) {
          kod += `<p ms-auto>
            ${kosarLista[index].nev} <br> ${kosarLista[index].ar}
            </p>`;
        }
        kosarGomb.insertAdjacentHTML("beforeend", kod);
      } else {
        kosarGomb.innerHTML = `<img src="forras/meatballs.png" alt="logo"><br>`;
      }

      szamlalo++;
    });
    this.#lista.forEach((elem, index) => {
      new Termek(elem, index, this.szuloElem);
    });
  }
}

/*
export function init() {
    const termek = new Termek({nev:"nev", leiras:"leiras",
         kep:"forras/clay-banks-lgOnObd8XII-unsplash.jpg", ar:"ar", ertekeles:"ertekeles"},szuloElem);
}
*/
