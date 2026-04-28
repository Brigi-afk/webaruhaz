import Admin from "./Admin.js";
import { TermekLista } from "../termekLista.js";
import { kosarLista } from "../kosarLista.js";

const szuloElem = document.querySelector("article");
const admin = new Admin(TermekLista, szuloElem);

window.addEventListener("termHozzaad", (e) => {
  kosarLista.push({
    nev: e.detail.nev,
    ar: e.detail.ar
  });
  console.log(kosarLista);
});

window.addEventListener("termTorol", (e) => {
  kosarLista.pop({
    nev: e.detail.nev,
    ar: e.detail.ar
  });
  console.log(kosarLista);
});