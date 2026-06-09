window.onload = function() {
    cargarTablaVuelos();
};

async function cargarTablaVuelos() {
    const tbody = document.getElementById('tablaVuelosBody');
    if (!tbody) return;

    try {
        const response = await fetch('/api/vuelos');
        const vuelos = await response.json();

        tbody.innerHTML = '';
        let total = vuelos.length;
        let alertas = 0;

        vuelos.forEach(vuelo => {
            if (vuelo.estado === 'demorado' || vuelo.estado === 'cancelado') alertas++;

            const fila = `
                <tr>
                    <td><strong>${vuelo.id}</strong></td>
                    <td>${vuelo.origen} ➝ ${vuelo.destino}</td>
                    <td>${new Date(vuelo.hora_salida).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                    <td>${generarBadgeVuelo(vuelo.estado)}</td>
                    <td>${generarBotonesVuelo(vuelo)}</td>
                </tr>
            `;
            tbody.innerHTML += fila;
        });

        if(document.getElementById('kpi-total')) document.getElementById('kpi-total').innerText = total;
        if(document.getElementById('kpi-alert')) document.getElementById('kpi-alert').innerText = alertas;

    } catch (error) {
        console.error("Error cargando vuelos:", error);
        tbody.innerHTML = '<tr><td colspan="5">Error de conexión con el servidor</td></tr>';
    }
}

function generarBadgeVuelo(estado) {
    let colorClass = '';
    switch(estado) {
        case 'activo': colorClass = 'activo'; break;
        case 'demorado': colorClass = 'demorado'; break;
        case 'cancelado': colorClass = 'cancelado'; break;
        default: colorClass = 'programado';
    }
    return `<span class="badge ${colorClass}">${estado.toUpperCase()}</span>`;
}

function generarBotonesVuelo(vuelo) {
    if (vuelo.estado === 'cancelado') return '<span style="color:#999; font-size:12px;">Vuelo Cerrado</span>';
    
    return `
        <button class="btn-action cancel" onclick="cambiarEstadoVuelo(${vuelo.id}, 'cancelado')">Cancelar</button>
        <button class="btn-action delay" onclick="cambiarEstadoVuelo(${vuelo.id}, 'demorado')">Demorar</button>
        ${vuelo.estado !== 'activo' ? `<button class="btn-action active-btn" onclick="cambiarEstadoVuelo(${vuelo.id}, 'activo')">Activar</button>` : ''}
    `;
}

async function cambiarEstadoVuelo(id, nuevoEstado) {
    if (nuevoEstado === 'cancelado') {
        const password = prompt(" \nIngrese clave de Supervisor:");
        if (password !== "admin123") {
            alert(" Acceso Denegado.");
            return;
        }
    }

    if(!confirm(`¿Confirmar cambio de estado a ${nuevoEstado.toUpperCase()}?`)) return;

    try {
        const response = await fetch('/api/vuelos/actualizar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, nuevo_estado: nuevoEstado })
        });

        if (response.ok) {
            cargarTablaVuelos(); 
        } else {
            alert("Error al actualizar");
        }
    } catch (error) {
        alert("Error de red");
    }
}