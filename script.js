function showLogin() {

    // mostrar sección de autenticación
    document.getElementById("auth").style.display = "block";

    // mostrar login
    document.getElementById("loginForm").style.display = "block";

    // ocultar registro
    document.getElementById("registerForm").style.display = "none";

    // ocultar la página principal
    document.querySelector(".container").style.display = "none";
}

function toggleRegister() {

    let login = document.getElementById("loginForm");
    let register = document.getElementById("registerForm");

    if (register.style.display === "none") {
        login.style.display = "none";
        register.style.display = "block";
    } else {
        login.style.display = "block";
        register.style.display = "none";
    }
}

function login() {

    document.getElementById("auth").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
}

function register() {

    alert("Usuario registrado correctamente");

    document.getElementById("registerForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
}

function logout(){

    document.getElementById("dashboard").style.display = "none";
    document.querySelector(".container").style.display = "block";
}

function showLogin(){

document.getElementById("auth").style.display = "flex";

document.getElementById("loginForm").style.display = "block";

document.getElementById("registerForm").style.display = "none";

}