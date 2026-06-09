window.onload = function() {
    cargarTablaOperaciones();
};

async function cargarTablaOperaciones() {
    const tbody = document.getElementById('tablaOpsBody');
    if (!tbody) return;

    try {
        const response = await fetch('/api/operaciones');
        const tareas = await response.json();

        tbody.innerHTML = '';
        let pending = 0, progress = 0, done = 0;

        tareas.forEach(tarea => {
            if(tarea.estado === 'pendiente') pending++;
            if(tarea.estado === 'en_proceso') progress++;
            if(tarea.estado === 'finalizado') done++;

            const fila = `
                <tr>
                    <td>#${tarea.id}</td>
                    <td><strong>${tarea.tipo_operacion}</strong></td>
                    <td>${tarea.encargado}</td>
                    <td>${generarBadgeOperacion(tarea.estado)}</td>
                    <td>${generarBotonFlujo(tarea)}</td>
                </tr>
            `;
            tbody.innerHTML += fila;
        });

        if(document.getElementById('kpi-ops-pending')) {
            document.getElementById('kpi-ops-pending').innerText = pending;
            document.getElementById('kpi-ops-progress').innerText = progress;
            document.getElementById('kpi-ops-done').innerText = done;
        }

    } catch (error) {
        console.error(error);
        tbody.innerHTML = '<tr><td colspan="5">Error cargando operaciones</td></tr>';
    }
}

function generarBadgeOperacion(estado) {
    let style = '';
    let icon = '';
    
    if(estado === 'pendiente') { style = 'background:#dc3545; color:white;';  }
    else if(estado === 'en_proceso') { style = 'background:#ffc107; color:#333;';  }
    else { style = 'background:#28a745; color:white;'; }

    return `<span style="${style} padding:5px 10px; border-radius:15px; font-size:11px; font-weight:bold;">${estado.toUpperCase()} ${icon}</span>`;
}

function generarBotonFlujo(tarea) {
    if (tarea.estado === 'pendiente') {
        return `<button class="btn-action" style="background:#e3f2fd; color:#0d47a1;" onclick="cambiarEstadoOp(${tarea.id}, 'en_proceso')"> Iniciar Tarea</button>`;
    } 
    else if (tarea.estado === 'en_proceso') {
        return `<button class="btn-action" style="background:#e8f5e9; color:#1b5e20;" onclick="cambiarEstadoOp(${tarea.id}, 'finalizado')">Finalizar Tarea</button>`;
    } 
    else {
        return `<span style="color:#aaa; font-size:12px;">Tarea Completada</span>`;
    }
}

async function cambiarEstadoOp(id, nuevoEstado) {
    try {
        const response = await fetch('/api/operaciones/actualizar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, nuevo_estado: nuevoEstado })
        });

        if (response.ok) {
            cargarTablaOperaciones();
        }
    } catch (error) {
        alert("Error de conexión");
    }
}