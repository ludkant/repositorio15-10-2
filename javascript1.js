// ===== ARCHIVO JAVASCRIPT PEQUEÑO =====

// 1. Variables y constantes
const appName = "Mi App";
let contador = 0;

// 2. Función para saludar
function saludar(nombre = "Usuario") {
    return `¡Hola ${nombre}! Bienvenido a ${appName}`;
}

// 3. Función para incrementar contador
function incrementar() {
    contador++;
    console.log(`Contador: ${contador}`);
    return contador;
}

// 4. Función para validar email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// 5. Objeto con métodos útiles
const utils = {
    // Generar número aleatorio
    numeroAleatorio: (min = 1, max = 100) => {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    
    // Formatear fecha
    formatearFecha: (fecha = new Date()) => {
        return fecha.toLocaleDateString('es-ES');
    },
    
    // Capitalizar texto
    capitalizar: (texto) => {
        return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
    }
};

// 6. Eventos del DOM (cuando se carga la página)
document.addEventListener('DOMContentLoaded', function() {
    console.log(saludar());
    console.log(`Fecha actual: ${utils.formatearFecha()}`);
    console.log(`Número aleatorio: ${utils.numeroAleatorio()}`);
});

// 7. Función para cambiar tema (claro/oscuro)
function cambiarTema() {
    document.body.classList.toggle('tema-oscuro');
    const tema = document.body.classList.contains('tema-oscuro') ? 'oscuro' : 'claro';
    localStorage.setItem('tema', tema);
    console.log(`Tema cambiado a: ${tema}`);
}

// 8. Cargar tema guardado
function cargarTema() {
    const tema = localStorage.getItem('tema');
    if (tema === 'oscuro') {
        document.body.classList.add('tema-oscuro');
    }
}

// Ejecutar al cargar
cargarTema();

// ===== EXPORTAR FUNCIONES (si usas módulos) =====
// export { saludar, incrementar, validarEmail, utils, cambiarTema };