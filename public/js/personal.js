window.onload = function() {
    cargarTablaPersonal();
};

async function cargarTablaPersonal() {
    const tbody = document.getElementById('tablaPersonalBody');
    if (!tbody) return;

    try {
        const response = await fetch('/api/personal');
        const empleados = await response.json();

        tbody.innerHTML = '';
        let activos = 0, inactivos = 0;

        empleados.forEach(emp => {
            if(emp.estado === 'activo') activos++; else inactivos++;

            const fila = `
                <tr>
                    <td><strong>${emp.nombre}</strong></td>
                    <td>${emp.puesto}</td>
                    <td>$${emp.salario}</td>
                    <td>${generarBadgeEstado(emp.estado)}</td>
                    <td>${generarAccionesPersonal(emp)}</td>
                </tr>
            `;
            tbody.innerHTML += fila;
        });

        if(document.getElementById('kpi-activos')) {
            document.getElementById('kpi-activos').innerText = activos;
            document.getElementById('kpi-bajas').innerText = inactivos;
        }

    } catch (error) {
        console.error(error);
        tbody.innerHTML = '<tr><td colspan="5">Error cargando personal</td></tr>';
    }
}

function generarBadgeEstado(estado) {
    if (estado === 'activo') return '<span class="badge activo">DISPONIBLE</span>';
    return '<span class="badge cancelado">NO DISPONIBLE</span>';
}

function generarAccionesPersonal(emp) {
    if (emp.estado === 'activo') {
        return `
            <button class="btn-action cancel" onclick="cambiarEstadoPersonal(${emp.id}, 'inactivo')">Baja Médica</button>
            <button class="btn-action delay" onclick="cambiarEstadoPersonal(${emp.id}, 'inactivo')">Vacaciones</button>
        `;
    } 
    else {
        return `
            <button class="btn-action active-btn" onclick="cambiarEstadoPersonal(${emp.id}, 'activo')"> Reincorporar</button>
        `;
    }
}

async function cambiarEstadoPersonal(id, nuevoEstado) {
    if(!confirm(`¿Confirmar cambio de estado para el empleado?`)) return;

    try {
        const res = await fetch('/api/personal/actualizar', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ id, nuevo_estado: nuevoEstado })
        });
        if(res.ok) cargarTablaPersonal();
    } catch (error) {
        alert("Error de conexión");
    }
}