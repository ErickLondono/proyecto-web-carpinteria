
/* Permite acceder a cada link del nav-category y darle la funcionalidad de activar el checkbox */
document.querySelectorAll(".catalog-nav__link").forEach(link => {
    link.addEventListener("click", () => {
        const checkbox = document.getElementById(link.dataset.checkbox);
        if (checkbox.checked === true) {
            checkbox.checked = false;
            return
        }
        checkbox.checked = true;
    });
});