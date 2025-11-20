const loginSection = document.getElementById("login-section");
const mainApp = document.getElementById("main-app");

document.getElementById("btn-login").addEventListener("click", async () => {
    const user = document.getElementById("user").value;
    const pass = document.getElementById("pass").value;

    if (user === "" || pass === "") {
        document.getElementById("login-msg").innerText = "Completa los campos";
        return;
    }

    // API pública de login FAKE
    const response = await fetch("https://fakestoreapi.com/auth/login", {
        method: "POST",
        body: JSON.stringify({
            username: user,
            password: pass
        }),
        headers: { "Content-Type": "application/json" }
    });

    const data = await response.json();

    if (data.token) {
        loginSection.classList.add("hidden");
        mainApp.classList.remove("hidden");
    } else {
        document.getElementById("login-msg").innerText = "Usuario o contraseña incorrectos";
    }
});
