// ======= SELECCIONAMOS LOS ELEMENTOS =======
const linkCrearCuenta = document.getElementById('link-crear-cuenta');
const linkVolverLogin = document.getElementById('link-volver-login');
const registroContainer = document.getElementById('registro-container');
const loginContainer = document.querySelector('.registros-container');

const formLogin = document.querySelector('.form-login');
const formRegister = document.querySelector('.form-account');

const loginMensaje = document.getElementById('login-mensaje');
const registroMensaje = document.getElementById('registro-mensaje');

// ======= FUNCIONES PARA MOSTRAR/OCULTAR FORMULARIOS =======
linkCrearCuenta.addEventListener('click', (e) => {
    e.preventDefault();
    loginContainer.style.display = 'none';
    registroContainer.style.display = 'flex';
});

linkVolverLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registroContainer.style.display = 'none';
    loginContainer.style.display = 'flex';
});

// ======= FUNCIONES PARA ENVIAR FORMULARIOS AL BACKEND =======

// Login
formLogin.addEventListener('submit', async (e) => {
    e.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const contrasena = document.getElementById('contrasena').value;

    try {
        const response = await fetch('http://localhost:8080/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `usuario=${encodeURIComponent(usuario)}&contrasena=${encodeURIComponent(contrasena)}`
        });

        const result = await response.text();
        loginMensaje.textContent = result;
        loginMensaje.style.color = result.includes('✅') ? 'green' : 'red';

        // ✅ Si autenticación satisfactoria, ocultar login y mostrar mensaje de bienvenida
        if (result.includes('✅')) {
            formLogin.style.display = 'none';
            const successMsg = document.createElement('div');
            successMsg.textContent = "¡Bienvenido, " + usuario + "!";
            successMsg.style.color = 'green';
            successMsg.style.fontSize = '20px';
            loginContainer.appendChild(successMsg);
        }

    } catch (error) {
        console.error('Error en login:', error);
        loginMensaje.textContent = 'Ocurrió un error al iniciar sesión';
        loginMensaje.style.color = 'red';
    }
});

// Registro
formRegister.addEventListener('submit', async (e) => {
    e.preventDefault();

    const usuario = document.getElementById('nombre').value;
    const contrasena = document.getElementById('pass1').value;
    const confirmar = document.getElementById('pass2').value;

    // Validar que las contraseñas coincidan
    if (contrasena !== confirmar) {
        registroMensaje.textContent = '❌ Las contraseñas no coinciden';
        registroMensaje.style.color = 'red';
        return;
    }

    try {
        const response = await fetch('http://localhost:8080/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `usuario=${encodeURIComponent(usuario)}&contrasena=${encodeURIComponent(contrasena)}`
        });

        const result = await response.text();
        registroMensaje.textContent = result;
        registroMensaje.style.color = result.includes('registrado correctamente') ? 'green' : 'red';

        // Si se registró correctamente, volver al login y limpiar formulario
        if (result.includes('registrado correctamente')) {
            registroContainer.style.display = 'none';
            loginContainer.style.display = 'flex';
            formRegister.reset();
        }

    } catch (error) {
        console.error('Error en registro:', error);
        registroMensaje.textContent = 'Ocurrió un error al registrar el usuario';
        registroMensaje.style.color = 'red';
    }
});
