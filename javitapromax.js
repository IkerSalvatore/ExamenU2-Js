const figurita = document.getElementById("figurita");
const btncambiar = document.getElementById("btncambiar");
const btncolor = document.getElementById("btncolor");

const colores = ["#e63946", "#457b9d", "#2a9d8f"];

let indiceColor = 0;
let circulito = false;

btncambiar.addEventListener("click", function () {

    circulito = !circulito;

    if (circulito) {
        figurita.style.borderRadius = "50%";
    } else {
        figurita.style.borderRadius = "0%";
    }

});

btncolor.addEventListener("click", function () {

    indiceColor++;

    if (indiceColor == 3) {
        indiceColor = 0;
    }

    figurita.style.backgroundColor = colores[indiceColor];

});