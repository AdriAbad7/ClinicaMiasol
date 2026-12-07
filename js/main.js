// ============================================================
// Esta parte de código se encargará de abrir y cerrar el menú
// de navegación cuando la web se visualice en móviles
// ============================================================
// Seleccionamos el botón de menú y la navegación
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

// Esto siguiente es para abrir y cerrar el menú al pulsar
// el botón
menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("show");

        // Con esto actualizamos el estado del botón
        const isOpen = navigation.classList.contains("show");
        // Con esto hacemos que aparezcan "Iniciar sesión" y "Registro" en el menú
        document.querySelector(".header-buttons").classList.toggle("mobile-show", isOpen);
        // Con esto hacemos que cambie el signo ☰ por ✕
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

// Cerramos el menú al seleccionar una sección
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        // Cerramos el menú móvil completo
        navigation.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

        document.querySelector(".header-buttons").classList.remove("mobile-show");

        // Quitamos el resaltado de todos los enlaces
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        // Resaltamos el enlace seleccionado
        link.classList.add("active");
    });
});

// ==============================================================================
// FUNCIONAMIENTO PARA CAMBIAR ENTRE LAS PESTAÑAS DE INICIO DE SESIÓN Y REGISTRO
// ==============================================================================
const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");

const loginPanel = document.getElementById("login-panel");
const registerPanel = document.getElementById("register-panel");

function showAccountPanel(panel) {
    if (!loginTab || !registerTab || !loginPanel || !registerPanel) {
        return;
    }

    if (panel === "login") {
        loginPanel.hidden = false;
        registerPanel.hidden = true;

        loginTab.classList.add("active");
        registerTab.classList.remove("active");

        loginTab.setAttribute("aria-selected", "true");
        registerTab.setAttribute("aria-selected", "false");
    } else {
        loginPanel.hidden = true;
        registerPanel.hidden = false;

        registerTab.classList.add("active");
        loginTab.classList.remove("active");

        registerTab.setAttribute("aria-selected", "true");
        loginTab.setAttribute("aria-selected", "false");
    }
}

// PULSAR LAS PESTAÑAS SUPERIORES
if (loginTab && registerTab) {
    loginTab.addEventListener("click", () => {
        showAccountPanel("login");
    });

    registerTab.addEventListener("click", () => {
        showAccountPanel("register");
    });
}

// ABRIR LA PESTAÑA SEGÚN EL ENLACE QUE SE HAYA PULSADO
const urlParams = new URLSearchParams(window.location.search);
const requestedPanel = urlParams.get("panel");

if (requestedPanel === "register") {
    showAccountPanel("register");
} else if (requestedPanel === "login") {
    showAccountPanel("login");
}

// CAMBIAR DE FORMULARIO DESDE LOS ENLACES INFERIORES
const accountSwitchLinks = document.querySelectorAll("[data-show-panel]");

accountSwitchLinks.forEach(link => {
    link.addEventListener("click", () => {
        showAccountPanel(link.dataset.showPanel);
    });
});

// EVITAR QUE LOS FORMULARIOS SE ENVÍEN DURANTE LA PRIMERA ENTREGA
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

if (loginForm) {
    loginForm.addEventListener("submit", event => {
        event.preventDefault();
    });
}

// ENVÍO DEL FORMULARIO DE REGISTRO A PHP
if (registerForm) {
    registerForm.addEventListener("submit", async event => {
        event.preventDefault();

        const submitButton = registerForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent = "Creando cuenta..";

        try {
            const response = await fetch(
                "../api/auth/register.php",
                {
                    method: "POST",
                    body: new FormData(registerForm)
                }
            );

            const result = await response.json();

            alert(result.message);

            if (result.success) {
                registerForm.reset();
                showAccountPanel("login");
            }

        } catch (error) {
            alert("No se ha podido conectar con el servidor.");

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Crear cuenta";
        }
    });
}

// ENLACE VISUAL PARA RECUPERAR CONTRASEÑA
const forgotPassword = document.getElementById("forgot-password");

if (forgotPassword) {
    forgotPassword.addEventListener("click", event => {
        event.preventDefault();
    });
}

// ==========================================================================
// FUNCIONAMIENTO PARA CAMBIAR AL MODO OSCURO Y QUE EL NAVEGADOR LO RECUERDE
// ==========================================================================
const themeToggle = document.getElementById("theme-toggle");

// Aplicar el tema guardado o utilizar el modo claro por defecto
const savedTheme = localStorage.getItem("miasol-theme") || "light";

document.documentElement.setAttribute("data-theme", savedTheme);

// Actualizar el icono y la descripción del botón
function updateThemeButton() {
    if (!themeToggle) {
        return;
    }

    const currentTheme = document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        themeToggle.textContent = "☀️";
        themeToggle.setAttribute("aria-label", "Activar modo claro");
        themeToggle.setAttribute("title", "Activar modo claro");
    } else {
        themeToggle.textContent = "🌙";
        themeToggle.setAttribute("aria-label", "Activar modo oscuro");
        themeToggle.setAttribute("title", "Activar modo oscuro");
    }
}

// Cambiar de tema al pulsar el botón
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        document.documentElement.setAttribute("data-theme", newTheme);

        localStorage.setItem("miasol-theme", newTheme);

        updateThemeButton();
    });
}

updateThemeButton();