// Variables globales para mantener el estado
let numeroAutos = 0;
let vehiculosData = [];

/**
 * Función para generar los formularios dinámicos de vehículos
 */
function enviar() {
    // Validar campos obligatorios
    const nombre = document.getElementById("nombre").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const razonSocial = document.getElementById("razonSocial").value.trim();
    const nAutosInput = document.getElementById("nAutos").value.trim();

    // Validaciones básicas
    if (!nombre || !apellidos || !razonSocial || !nAutosInput) {
        mostrarError("Por favor, complete todos los campos obligatorios.");
        return;
    }

    numeroAutos = parseInt(nAutosInput);
    if (isNaN(numeroAutos) || numeroAutos <= 0 || numeroAutos > 50) {
        mostrarError("Por favor, ingrese un número válido de vehículos (1-50).");
        return;
    }

    // Limpiar formularios previos
    document.getElementById("formularios").innerHTML = "";
    vehiculosData = [];

    // Generar formularios para cada vehículo
    generarFormulariosVehiculos();

    // Agregar botón de calcular
    agregarBotonCalcular();

    // Mostrar animación de carga
    mostrarAnimacionCarga();
}

/**
 * Genera los formularios individuales para cada vehículo
 */
function generarFormulariosVehiculos() {
    const contenedor = document.getElementById("formularios");

    for (let i = 1; i <= numeroAutos; i++) {
        const vehiculoHTML = crearFormularioVehiculo(i);
        contenedor.innerHTML += vehiculoHTML;
    }
}

/**
 * Crea el HTML para un formulario individual de vehículo
 * @param {number} numeroVehiculo - Número del vehículo
 * @returns {string} HTML del formulario
 */
function crearFormularioVehiculo(numeroVehiculo) {
    return `
        <div class="bloque" data-vehiculo="${numeroVehiculo}">
            <h3>🚙 Vehículo Nº ${numeroVehiculo}</h3>

            <p>🔧 Motorización:</p>
            <label>
                <input type="radio" id="radio1${numeroVehiculo}" name="motorizacion${numeroVehiculo}" value="Diesel" required>
                🛢️ Diesel
            </label>
            <label>
                <input type="radio" id="radio2${numeroVehiculo}" name="motorizacion${numeroVehiculo}" value="Gasolina">
                ⛽ Gasolina
            </label>
            <label>
                <input type="radio" id="radio3${numeroVehiculo}" name="motorizacion${numeroVehiculo}" value="Hibrido">
                🔋 Híbrido
            </label>
            <label>
                <input type="radio" id="radio4${numeroVehiculo}" name="motorizacion${numeroVehiculo}" value="Electrico">
                ⚡ Eléctrico
            </label>
            <div class="aprobados">
                <p>📋 Estado de la ITV:</p>
                <label>
                    <input type="radio" id="radio5${numeroVehiculo}" value="Aprobo" name="aprobados${numeroVehiculo}">
                    ✅ Aprobado
                </label>
                <label>
                    <input type="radio" id="radio6${numeroVehiculo}" value="NoAprobo" name="aprobados${numeroVehiculo}">
                    ❌ No Aprobado
                </label>
            </div>
            <label for="observaciones${numeroVehiculo}">📝 Observaciones del vehículo:</label>
            <textarea
                id="observaciones${numeroVehiculo}"
                name="observaciones${numeroVehiculo}"
                class="caja-texto"
                placeholder="Ingrese observaciones sobre el estado del vehículo..."
                maxlength="250"
                rows="4">
            </textarea>
        </div>
    `;
}

/**
 * Agrega el botón de calcular al final de los formularios
 */
function agregarBotonCalcular() {
    const contenedor = document.getElementById("formularios");
    contenedor.innerHTML += `
        <button onclick="calcularYMostrar();" id="calcular" class="btn-primary" style="grid-column: 1 / -1; justify-self: center;">
            Calcular Resultados
        </button>
    `;
}

/**
 * Función principal para calcular todos los resultados
 */
function calcular() {
    try {
        // Obtener datos del cliente
        const datosCliente = obtenerDatosCliente();

        // Validar que todos los vehículos tengan datos completos
        if (!validarFormulariosVehiculos()) {
            return;
        }

        // Procesar datos de vehículos
        procesarDatosVehiculos();

        // Mostrar información del cliente
        mostrarInformacionCliente(datosCliente);

        // Mostrar estados de ITV
        mostrarEstadosITV();

        // Mostrar observaciones
        mostrarObservaciones();

        // Calcular y mostrar total
        calcularYMostrarTotal();

    } catch (error) {
        console.error("Error en el cálculo:", error);
        mostrarError("Ha ocurrido un error al procesar los datos. Por favor, verifique la información ingresada.");
    }
}

/**
 * Obtiene los datos básicos del cliente
 * @returns {Object} Datos del cliente
 */
function obtenerDatosCliente() {
    return {
        nombre: document.getElementById("nombre").value.trim(),
        apellidos: document.getElementById("apellidos").value.trim(),
        razonSocial: document.getElementById("razonSocial").value.trim(),
        nAutos: numeroAutos
    };
}

/**
 * Valida que todos los formularios de vehículos estén completos
 * @returns {boolean} True si todos los formularios son válidos
 */
function validarFormulariosVehiculos() {
    for (let i = 1; i <= numeroAutos; i++) {
        // Verificar motorización
        const motorizacionSeleccionada = document.querySelector(`input[name="motorizacion${i}"]:checked`);
        if (!motorizacionSeleccionada) {
            mostrarError(`Por favor, seleccione la motorización para el vehículo ${i}.`);
            return false;
        }

        // Verificar estado ITV
        const itvSeleccionado = document.querySelector(`input[name="aprobados${i}"]:checked`);
        if (!itvSeleccionado) {
            mostrarError(`Por favor, seleccione el estado ITV para el vehículo ${i}.`);
            return false;
        }
    }
    return true;
}

/**
 * Procesa y almacena los datos de todos los vehículos
 */
function procesarDatosVehiculos() {
    vehiculosData = [];

    for (let i = 1; i <= numeroAutos; i++) {
        const motorizacion = document.querySelector(`input[name="motorizacion${i}"]:checked`).value;
        const estadoITV = document.querySelector(`input[name="aprobados${i}"]:checked`).value;
        const observaciones = document.getElementById(`observaciones${i}`).value.trim();

        vehiculosData.push({
            numero: i,
            motorizacion: motorizacion,
            estadoITV: estadoITV,
            observaciones: observaciones
        });
    }
}

/**
 * Muestra la información del cliente en la sección de resultados
 * @param {Object} datos - Datos del cliente
 */
function mostrarInformacionCliente(datos) {
    document.getElementById("informacion").innerHTML = `
        <h3>👤 Información del Cliente</h3>
        <div>Nombre: <span>${datos.nombre}</span></div>
        <div>Apellidos: <span>${datos.apellidos}</span></div>
        <div>Razón Social: <span>${datos.razonSocial}</span></div>
        <div>Nº de Vehículos: <span>${datos.nAutos}</span></div>
    `;
}

/**
 * Muestra los estados de ITV de todos los vehículos
 */
function mostrarEstadosITV() {
    let estadosHTML = "";

    vehiculosData.forEach(vehiculo => {
        const emoji = vehiculo.estadoITV === "Aprobo" ? "✅" : "❌";
        const estado = vehiculo.estadoITV === "Aprobo" ? "Aprobado" : "No Aprobado";
        const clase = vehiculo.estadoITV === "Aprobo" ? "aprobado" : "no-aprobado";

        estadosHTML += `
            <div class="estado-vehiculo ${clase}">
                ${emoji} Vehículo Nº ${vehiculo.numero}: ${estado}
            </div>
        `;
    });

    document.getElementById("raprobado").innerHTML = estadosHTML;
}

/**
 * Muestra las observaciones de todos los vehículos
 */
function mostrarObservaciones() {
    let observacionesHTML = "";

    vehiculosData.forEach(vehiculo => {
        if (vehiculo.observaciones) {
            observacionesHTML += `
                <div class="observacion-vehiculo">
                    <strong>🚗 Vehículo Nº ${vehiculo.numero}:</strong><br>
                    <div class="caja-texto">${vehiculo.observaciones}</div>
                </div>
            `;
        }
    });

    if (observacionesHTML === "") {
        observacionesHTML = "<em>Sin observaciones registradas</em>";
    }

    document.getElementById("robservaciones").innerHTML = observacionesHTML;
}

/**
 * Calcula el total a pagar basado en las motorizaciones
 */
function calcularYMostrarTotal() {
    const tarifas = {
        "Diesel": 50,
        "Gasolina": 45,
        "Hibrido": 35,
        "Electrico": 30
    };

    let contadores = {
        "Diesel": 0,
        "Gasolina": 0,
        "Hibrido": 0,
        "Electrico": 0
    };

    // Contar vehículos por tipo de motorización
    vehiculosData.forEach(vehiculo => {
        contadores[vehiculo.motorizacion]++;
    });

    // Calcular costos por tipo
    const costos = {
        diesel: tarifas.Diesel * contadores.Diesel,
        gasolina: tarifas.Gasolina * contadores.Gasolina,
        hibrido: tarifas.Hibrido * contadores.Hibrido,
        electrico: tarifas.Electrico * contadores.Electrico
    };

    const totalGeneral = costos.diesel + costos.gasolina + costos.hibrido + costos.electrico;

    // Crear desglose detallado
    let desglose = "";
    Object.keys(contadores).forEach(tipo => {
        if (contadores[tipo] > 0) {
            const costo = tarifas[tipo] * contadores[tipo];
            desglose += `
                <div class="desglose-item">
                    ${obtenerEmojiMotorizacion(tipo)} ${contadores[tipo]} ${tipo}: ${costo}€
                </div>
            `;
        }
    });

    document.getElementById("total").innerHTML = `
        <div class="total-desglose">
            ${desglose}
            <div class="total-final">
                💰 Total: ${totalGeneral}€
            </div>
        </div>
    `;
}

/**
 * Obtiene el emoji correspondiente al tipo de motorización
 * @param {string} tipo - Tipo de motorización
 * @returns {string} Emoji correspondiente
 */
function obtenerEmojiMotorizacion(tipo) {
    const emojis = {
        "Diesel": "🛢️",
        "Gasolina": "⛽",
        "Hibrido": "🔋",
        "Electrico": "⚡"
    };
    return emojis[tipo] || "🚗";
}

/**
 * Oculta el formulario y muestra los resultados
 */
function ocultarCaja() {
    const formularios = document.getElementById("formularios");
    const formSection = document.querySelector(".form-section");
    const resultados = document.getElementById("muestra");

    // Animación de salida para formularios dinámicos y sección principal
    formularios.style.opacity = "0";
    formularios.style.transform = "translateY(-20px)";
    formSection.style.opacity = "0";
    formSection.style.transform = "translateY(-20px)";

    setTimeout(() => {
        formularios.style.display = "none";
        formSection.style.display = "none";
        mostrarResultados();
    }, 300);
}

/**
 * Muestra la sección de resultados con animación
 */
function mostrarResultados() {
    const resultados = document.getElementById("muestra");
    resultados.classList.add("show");

    // Animación de entrada
    setTimeout(() => {
        resultados.style.opacity = "1";
        resultados.style.transform = "translateY(0)";
    }, 100);

    // Scroll suave hacia los resultados
    resultados.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/**
 * Muestra un mensaje de error estilizado
 * @param {string} mensaje - Mensaje de error a mostrar
 */
function mostrarError(mensaje) {
    // Remover alertas anteriores
    const alertaAnterior = document.querySelector(".alert-error");
    if (alertaAnterior) {
        alertaAnterior.remove();
    }

    // Crear nueva alerta
    const alerta = document.createElement("div");
    alerta.className = "alert-error";
    alerta.innerHTML = `
        <div class="alert-content">
            <span class="alert-icon">⚠️</span>
            <span class="alert-message">${mensaje}</span>
            <button class="alert-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;

    // Agregar estilos dinámicamente si no existen
    if (!document.querySelector("#alert-styles")) {
        const estilos = document.createElement("style");
        estilos.id = "alert-styles";
        estilos.textContent = `
            .alert-error {
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
                border: 2px solid #ef4444;
                border-radius: 0.75rem;
                padding: 1rem;
                box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
                z-index: 1000;
                max-width: 400px;
                animation: slideIn 0.3s ease-out;
            }
            .alert-content {
                display: flex;
                align-items: center;
                gap: 0.75rem;
            }
            .alert-icon {
                font-size: 1.5rem;
                flex-shrink: 0;
            }
            .alert-message {
                color: #dc2626;
                font-weight: 600;
                flex-grow: 1;
            }
            .alert-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                color: #dc2626;
                cursor: pointer;
                padding: 0;
                width: auto;
                height: auto;
                margin: 0;
                flex-shrink: 0;
            }
            .alert-close:hover {
                background: rgba(220, 38, 38, 0.1);
                border-radius: 50%;
            }
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(estilos);
    }

    document.body.appendChild(alerta);

    // Auto-remover después de 5 segundos
    setTimeout(() => {
        if (alerta.parentElement) {
            alerta.style.animation = "slideIn 0.3s ease-out reverse";
            setTimeout(() => alerta.remove(), 300);
        }
    }, 5000);
}

/**
 * Muestra una animación de carga mientras se generan los formularios
 */
function mostrarAnimacionCarga() {
    const btnEnviar = document.getElementById("enviar");
    const textoOriginal = btnEnviar.innerHTML;

    btnEnviar.classList.add("loading");
    btnEnviar.innerHTML = "⏳ Generando formularios...";
    btnEnviar.disabled = true;

    setTimeout(() => {
        btnEnviar.classList.remove("loading");
        btnEnviar.innerHTML = textoOriginal;
        btnEnviar.disabled = false;
    }, 1000);
}

/**
 * Añade interactividad y validación en tiempo real
 */
function inicializarEventos() {
    // Validación en tiempo real para el número de vehículos
    const nAutosInput = document.getElementById("nAutos");
    nAutosInput.addEventListener("input", function() {
        const valor = parseInt(this.value);
        if (valor > 50) {
            this.value = 50;
            mostrarError("El número máximo de vehículos es 50.");
        }
        if (valor < 0) {
            this.value = "";
        }
    });

    // Permitir solo números en el campo de vehículos
    nAutosInput.addEventListener("keypress", function(e) {
        if (!/[0-9]/.test(e.key) && !['Backspace', 'Delete', 'Tab', 'Enter'].includes(e.key)) {
            e.preventDefault();
        }
    });

    // Capitalizar automáticamente nombres y apellidos
    const camposTexto = ['nombre', 'apellidos', 'razonSocial'];
    camposTexto.forEach(campo => {
        const input = document.getElementById(campo);
        input.addEventListener("input", function() {
            this.value = this.value.charAt(0).toUpperCase() + this.value.slice(1);
        });
    });
}

/**
 * Funciones auxiliares para mejorar la experiencia del usuario
 */
// Función para reiniciar el formulario
function reiniciarFormulario() {
    if (confirm("¿Está seguro que desea reiniciar el formulario? Se perderán todos los datos ingresados.")) {
        location.reload();
    }
}

// Función para exportar resultados (funcionalidad adicional)
function exportarResultados() {
    const datosExportacion = {
        cliente: obtenerDatosCliente(),
        vehiculos: vehiculosData,
        fecha: new Date().toLocaleDateString('es-ES'),
        hora: new Date().toLocaleTimeString('es-ES')
    };

    const jsonStr = JSON.stringify(datosExportacion, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `ITV_${datosExportacion.cliente.apellidos}_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Función para imprimir resultados
function imprimirResultados() {
    const contenidoOriginal = document.body.innerHTML;
    const resultados = document.getElementById("muestra").outerHTML;
    const informacionCliente = document.getElementById("informacion").outerHTML;

    document.body.innerHTML = `
        <div style="padding: 20px; font-family: Arial, sans-serif;">
            <h1 style="text-align: center; color: #2563eb;">Concesionario de Coches - Resultados ITV</h1>
            <hr style="margin: 20px 0;">
            ${informacionCliente}
            ${resultados}
            <div style="margin-top: 30px; text-align: center; font-size: 12px; color: #666;">
                Impreso el ${new Date().toLocaleDateString('es-ES')} a las ${new Date().toLocaleTimeString('es-ES')}
            </div>
        </div>
    `;

    window.print();
    document.body.innerHTML = contenidoOriginal;

    // Reinicializar eventos después de restaurar el contenido
    inicializarEventos();
}

/**
 * Función para añadir botones adicionales a los resultados
 */
function agregarBotonesAccion() {
    const muestra = document.getElementById("muestra");

    if (!document.getElementById("botones-accion")) {
        const botonesHTML = `
            <div id="botones-accion" class="info-card full-width">
                <div style="padding: 1.5rem; text-align: center;">
                    <h3> Acciones Disponibles</h3>
                    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-top: 1rem;">
                        <button onclick="imprimirResultados()" class="btn-secondary">
                            🖨️ Imprimir
                        </button>
                        <button onclick="exportarResultados()" class="btn-secondary">
                            📥 Exportar JSON
                        </button>
                        <button onclick="reiniciarFormulario()" class="btn-secondary">
                            🔄 Nuevo Formulario
                        </button>
                    </div>
                </div>
            </div>
        `;
        muestra.innerHTML += botonesHTML;

        // Agregar estilos para los botones secundarios
        agregarEstilosBotonSecundario();
    }
}

/**
 * Agrega estilos para botones secundarios
 */
function agregarEstilosBotonSecundario() {
    if (!document.querySelector("#btn-secondary-styles")) {
        const estilos = document.createElement("style");
        estilos.id = "btn-secondary-styles";
        estilos.textContent = `
            .btn-secondary {
                padding: 0.75rem 1.5rem;
                background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
                color: #2563eb;
                border: 2px solid #2563eb;
                border-radius: 0.5rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
                font-size: 0.9rem;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                margin: 0;
                width: auto;
                height: auto;
            }
            .btn-secondary:hover {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                transform: translateY(-2px);
                box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
            }
            .estado-vehiculo {
                padding: 0.75rem;
                margin: 0.5rem 0;
                border-radius: 0.5rem;
                font-weight: 600;
                background: rgba(37, 99, 235, 0.05);
                border-left: 4px solid #2563eb;
            }
            .estado-vehiculo.aprobado {
                background: rgba(16, 185, 129, 0.1);
                border-left-color: #10b981;
                color: #10b981;
            }
            .estado-vehiculo.no-aprobado {
                background: rgba(239, 68, 68, 0.1);
                border-left-color: #ef4444;
                color: #ef4444;
            }
            .observacion-vehiculo {
                margin: 1rem 0;
                padding: 1rem;
                background: rgba(37, 99, 235, 0.05);
                border-radius: 0.5rem;
                border: 1px solid rgba(37, 99, 235, 0.1);
            }
            .total-desglose {
                text-align: left;
            }
            .desglose-item {
                padding: 0.5rem;
                margin: 0.25rem 0;
                background: rgba(16, 185, 129, 0.1);
                border-radius: 0.375rem;
                font-size: 0.95rem;
                font-weight: 600;
            }
            .total-final {
                margin-top: 1rem;
                padding: 1rem;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                border-radius: 0.5rem;
                text-align: center;
                font-size: 1.25rem;
                font-weight: 800;
                text-shadow: 0 1px 2px rgba(0,0,0,0.1);
            }
        `;
        document.head.appendChild(estilos);
    }
}

/**
 * Función combinada para calcular y mostrar resultados
 */
function calcularYMostrar() {
    // Validar que todos los vehículos tengan datos completos
    if (!validarFormulariosVehiculos()) {
        return; // Detener la ejecución si hay errores
    }
    // Si la validación es exitosa, calcular y mostrar resultados
    calcular();
    ocultarCaja();
    setTimeout(() => {
        agregarBotonesAccion();
    }, 500);
}

// Inicializar eventos cuando el DOM esté cargado
document.addEventListener("DOMContentLoaded", function() {
    inicializarEventos();

    // Ocultar resultados inicialmente
    const muestra = document.getElementById("muestra");
    muestra.style.opacity = "0";
    muestra.style.transform = "translateY(20px)";
    muestra.style.transition = "all 0.3s ease";
});
