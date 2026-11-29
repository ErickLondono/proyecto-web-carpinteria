

const carrusel = document.getElementById("carousel");
const avanzar = document.getElementById("next-btn");
const retroceder = document.getElementById("prev-btn");

let indice = 0;
const totalImagenes = carrusel.querySelectorAll("img").length;

function actualizarCarrusel () {
    carrusel.style.transform = `translateX(-${indice * 100}%)`;
}

avanzar.addEventListener("click", function () {
        indice++;
        if (indice === totalImagenes) {
            indice = 0;
        }
    actualizarCarrusel();
});

retroceder.addEventListener("click", function () {
        indice--;
        if (indice < 0) {
            indice = totalImagenes - 1;
        }
    actualizarCarrusel();
});

