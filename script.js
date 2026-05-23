let captchaText = "";
let recoveryCaptchaText = "";

const form = document.getElementById("loginForm");
const documento = document.getElementById("documento");
const password = document.getElementById("password");
const captchaInput = document.getElementById("captchaInput");
const captchaCanvas = document.getElementById("captchaCanvas");
const tipoDoc = document.getElementById("tipoDoc");

const openRecovery = document.getElementById("openRecovery");
const closeRecovery = document.getElementById("closeRecovery");
const recoveryOverlay = document.getElementById("recoveryOverlay");
const recoveryForm = document.getElementById("recoveryForm");
const recoveryTipoDoc = document.getElementById("recoveryTipoDoc");
const recoveryDocumento = document.getElementById("recoveryDocumento");
const recoveryEmail = document.getElementById("recoveryEmail");
const recoveryCaptchaInput = document.getElementById("recoveryCaptchaInput");
const recoveryCaptchaCanvas = document.getElementById("recoveryCaptchaCanvas");

function generarTextoCaptcha() {
    const letras = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
    let texto = "";

    for (let i = 0; i < 5; i++) {
        texto += letras.charAt(Math.floor(Math.random() * letras.length));
    }

    return texto;
}

function dibujarCaptcha(canvas, texto) {
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < 600; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? "#001aff" : "#7b77ff";
        ctx.beginPath();
        ctx.arc(
            Math.random() * canvas.width,
            Math.random() * canvas.height,
            Math.random() * 1.5,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }

    for (let i = 0; i < 8; i++) {
        ctx.strokeStyle = "rgba(0, 0, 255, 0.25)";
        ctx.beginPath();
        ctx.moveTo(
            Math.random() * canvas.width,
            Math.random() * canvas.height
        );
        ctx.lineTo(
            Math.random() * canvas.width,
            Math.random() * canvas.height
        );
        ctx.stroke();
    }

    ctx.font = "bold 46px Georgia";
    ctx.fillStyle = "#001aff";
    ctx.textBaseline = "middle";

    for (let i = 0; i < texto.length; i++) {
        const x = 25 + i * 38;
        const y = canvas.height / 2 + Math.random() * 8;
        const angle = (Math.random() - 0.5) * 0.6;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.fillText(texto[i], 0, 0);
        ctx.restore();
    }
}

function generarCaptchaPrincipal() {
    captchaText = generarTextoCaptcha();
    dibujarCaptcha(captchaCanvas, captchaText);
}

function generarCaptchaRecuperacion() {
    recoveryCaptchaText = generarTextoCaptcha();
    dibujarCaptcha(recoveryCaptchaCanvas, recoveryCaptchaText);
}

// Documento login: solo números
documento.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");

    if (tipoDoc.value === "dni") {
        this.maxLength = 8;
    } else {
        this.maxLength = 12;
    }
});

tipoDoc.addEventListener("change", function () {
    documento.value = "";

    if (this.value === "dni") {
        documento.maxLength = 8;
        documento.placeholder = "Nro de Documento";
    } else {
        documento.maxLength = 12;
        documento.placeholder = "Carnet Extranjería";
    }
});

// Documento recuperación: solo números
recoveryDocumento.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");

    if (recoveryTipoDoc.value === "dni") {
        this.maxLength = 8;
    } else {
        this.maxLength = 12;
    }
});

recoveryTipoDoc.addEventListener("change", function () {
    recoveryDocumento.value = "";

    if (this.value === "dni") {
        recoveryDocumento.maxLength = 8;
        recoveryDocumento.placeholder = "Nro de Documento";
    } else {
        recoveryDocumento.maxLength = 12;
        recoveryDocumento.placeholder = "Carnet Extranjería";
    }
});

// Login
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const docValue = documento.value.trim();
    const passValue = password.value.trim();
    const captchaValue = captchaInput.value.trim();

    if (docValue === "") {
        alert("Ingrese su número de documento.");
        documento.focus();
        return;
    }

    if (tipoDoc.value === "dni" && docValue.length !== 8) {
        alert("El DNI debe tener 8 dígitos.");
        documento.focus();
        return;
    }

    if (passValue === "") {
        alert("Ingrese su contraseña.");
        password.focus();
        return;
    }

    if (captchaValue === "") {
        alert("Ingrese el texto de la imagen.");
        captchaInput.focus();
        return;
    }

    if (captchaValue !== captchaText) {
        alert("Captcha incorrecto. Intente nuevamente.");
        captchaInput.value = "";
        captchaInput.focus();
        return;
    }

    alert("Validación visual correcta. Esta maqueta no envía datos reales.");
});

// Abrir recuperar contraseña
openRecovery.addEventListener("click", function (e) {
    e.preventDefault();

    recoveryOverlay.classList.add("active");
    generarCaptchaRecuperacion();
});

// Cerrar recuperar contraseña
closeRecovery.addEventListener("click", function () {
    recoveryOverlay.classList.remove("active");
    recoveryForm.reset();
});

// Enviar recuperación
recoveryForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const docValue = recoveryDocumento.value.trim();
    const emailValue = recoveryEmail.value.trim();
    const captchaValue = recoveryCaptchaInput.value.trim();

    if (docValue === "") {
        alert("Ingrese su número de documento.");
        recoveryDocumento.focus();
        return;
    }

    if (recoveryTipoDoc.value === "dni" && docValue.length !== 8) {
        alert("El DNI debe tener 8 dígitos.");
        recoveryDocumento.focus();
        return;
    }

    if (emailValue === "") {
        alert("Ingrese su correo electrónico.");
        recoveryEmail.focus();
        return;
    }

    if (!emailValue.includes("@") || !emailValue.includes(".")) {
        alert("Ingrese un correo electrónico válido.");
        recoveryEmail.focus();
        return;
    }

    if (captchaValue === "") {
        alert("Ingrese el código de la imagen.");
        recoveryCaptchaInput.focus();
        return;
    }

    if (captchaValue !== recoveryCaptchaText) {
        alert("Código incorrecto. Intente nuevamente.");
        recoveryCaptchaInput.value = "";
        recoveryCaptchaInput.focus();
        return;
    }

    alert("Solicitud enviada correctamente. Esta maqueta no envía datos reales.");

    recoveryOverlay.classList.remove("active");
    recoveryForm.reset();
});

// El captcha principal solo cambia cuando recargas la página
generarCaptchaPrincipal();