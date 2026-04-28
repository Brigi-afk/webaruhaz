import Public from "./Public.js";
import { kosarLista } from "../kosarLista.js";

import { TermekLista } from "../termekLista.js";
const szuloElem = document.querySelector("article");

new Public(TermekLista,szuloElem)

window.addEventListener("termHozzaad", (e) => {
  kosarLista.push({
    nev: e.detail.nev,
    ar: e.detail.ar
  });
  console.log(kosarLista);
});