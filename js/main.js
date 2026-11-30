// Esta parte de código se encargará de abrir y cerrar el menú
// de navegación cuando la web se visualice en móviles
// Seleccionamos el botón de menú y la navegación
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

// Esto siguiente es para abrir y cerrar el menú al pulsar
// el botón
menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("show");

    // Con esto actualizamos el estado del botón
    const isOpen = navigation.classList.contains("show");

    // Con esto hacemos que cambie el signo ☰ por ✕
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Cerrar el menú al seleccionar una sección
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        // Cierra el menú móvil
        navigation.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

        // Quita el resaltado de todos los enlaces
        navLinks.forEach(item => {
            item.classList.remove("active");
        })

        // Resalta el enlace que hemos seleccionado
        link.classList.add("active");
    });
});