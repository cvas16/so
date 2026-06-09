window.onload = function() {
    cargarDatosDashboard();
};

async function cargarDatosDashboard() {
    try {
        const response = await fetch('/api/dashboard');
        const data = await response.json();

        document.getElementById('kpi-vuelos').innerText = data.kpi_vuelos;
        document.getElementById('kpi-personal').innerText = data.kpi_personal;
        document.getElementById('kpi-alertas').innerText = data.kpi_alertas;

        const tbody = document.getElementById('tablaDashboardBody');
        tbody.innerHTML = ''; 

        data.tabla_vuelos.forEach(vuelo => {
            const fila = `
                <tr>
                    <td><strong>LA-${vuelo.id}</strong></td>
                    <td>${vuelo.origen} ➝ ${vuelo.destino}</td>
                    <td>${generarBadgeSimple(vuelo.estado)}</td>
                    <td>${new Date(vuelo.hora_salida).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                </tr>
            `;
            tbody.innerHTML += fila;
        });

    } catch (error) {
        console.error("Error cargando dashboard:", error);
    }
}

function generarBadgeSimple(estado) {
    let color = '#666';
    if(estado === 'activo') color = 'green';
    if(estado === 'demorado') color = 'orange';
    if(estado === 'cancelado') color = 'red';
    
    return `<span style="color:${color}; font-weight:bold;">${estado.toUpperCase()}</span>`;
}