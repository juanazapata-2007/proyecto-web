
// Esperamos a que cargue todo el contenido para evitar errores
document.addEventListener('DOMContentLoaded', () => {
    
    // LÓGICA BOTÓN 1: Ir a Vacantes 
    const btnVacantes = document.getElementById('btnExplorar');
    if (btnVacantes) {
        btnVacantes.addEventListener('click', () => {
            window.location.href = "vacantes.html";
        });
    }

    // LÓGICA BOTÓN 2: Ir a Postulación 
    const btnPostular = document.getElementById('btnPostular');
    if (btnPostular) {
        btnPostular.addEventListener('click', () => {
            window.location.href = "postulacion.html";
        });
    }

    // Buscamos el formulario por su ID
    const formulario = document.getElementById('formularioPostulacion');
    const alertaError = document.getElementById('alertaError');
    
    if (formulario) {
        formulario.addEventListener('submit', function(evento) {
        evento.preventDefault(); // Evita que la página se recargue
        
        // Limpiar mensajes previos
        alertaError.style.display = "none";
        alertaError.innerHTML = "";

        // Obtener valores de los campos
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const edad = document.getElementById('edad').value.trim();
        const sexo = document.querySelector('input[name="sexo"]:checked');
        const puesto = document.getElementById('puesto').value;
        const disponibilidad = document.getElementById('disponibilidad').value;
        const cv = document.getElementById('cv').files[0];

        // 1. Validación de campos obligatorios
        if (!nombre || !email || !telefono || !edad || !sexo || !puesto || !disponibilidad) {
            mostrarError("Es necesario llenar todos los campos obligatorios.");
            return;
        }

        // 2. Validación de formato de Email (debe contener @)
        if (!email.includes('@')) {
            mostrarError("Verificar email: debe contener un '@'.");
            return;
        }

        // 3. Validación de compatibilidad de Horarios (Lógica Estricta)
        let esCompatible = true;
        let mensajeCompatibilidad = "";

        // Validación para Atención al Cliente y Data Entry (Lunes a Viernes / 4hs)
        if ((puesto === "atencion" || puesto === "data-entry")) {
            if (disponibilidad === "finde") {
                esCompatible = false;
                mensajeCompatibilidad = "Atención al Cliente y Data Entry son puestos de Lunes a Viernes. No son compatibles con disponibilidad exclusiva de Fines de Semana.";
            }
        } 
        
        // Validación para Asistente de Ventas (Lunes a Viernes 10 a 14hs)
        else if (puesto === "ventas") {
            if (disponibilidad !== "manana" && disponibilidad !== "completo") {
                esCompatible = false;
                mensajeCompatibilidad = "Para Ventas las únicas opciones válidas son Mañana o Full-time/Flexible.";
            }
        }

        // Validación para Community Manager (Lunes a Sábados 08 a 11hs)
        else if (puesto === "community") {
            if (disponibilidad === "tarde") {
                esCompatible = false;
                mensajeCompatibilidad = "Community Manager requiere disponibilidad matutina. No es compatible con el turno Tarde.";
            }
        }

        // Validación para Recepcionista (Lunes a Viernes 14 a 18hs)
        else if (puesto === "recepcionista") {
            if (disponibilidad !== "tarde" && disponibilidad !== "completo") {
                esCompatible = false;
                mensajeCompatibilidad = "Para Recepcionista las únicas opciones válidas son Tarde o Full-time/Flexible.";
            }
        }

        // Validación para Repositor (Sábados, Domingos y Feriados)
        else if (puesto === "repositor") {
            if (disponibilidad !== "finde" && disponibilidad !== "completo") {
                esCompatible = false;
                mensajeCompatibilidad = "El puesto de Repositor es exclusivo para Fines de Semana o disponibilidad Full-time/Flexible.";
            }
        }

        if (!esCompatible) {
            mostrarError(mensajeCompatibilidad);
            return;
        }

        // SI TODO ESTÁ OK, REDIRIGIMOS DIRECTAMENTE
        // saltamos de pagina
        window.location.href = "exito.html";
    });
}


// Función auxiliar para mostrar errores en el div de alerta
function mostrarError(mensaje) {
    alertaError.innerHTML = "⚠️ " + mensaje;
    alertaError.style.display = "block";
    alertaError.style.color = "red";
    window.scrollTo({ top: alertaError.offsetTop - 100, behavior: 'smooth' });
}


});
