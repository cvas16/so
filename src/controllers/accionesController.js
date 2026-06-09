import pool from '../config/database.js';
export const obtenerDatosDashboard = async (req, res) => {
    try {
        const [vuelosRows] = await pool.query("SELECT COUNT(*) as total FROM vuelos WHERE estado = 'activo'");
        const [personalRows] = await pool.query("SELECT COUNT(*) as total FROM trabajadores WHERE estado = 'activo'");
        const [alertasRows] = await pool.query("SELECT COUNT(*) as total FROM operaciones WHERE estado = 'pendiente'");

        const [ultimosVuelos] = await pool.query("SELECT * FROM vuelos ORDER BY hora_salida DESC LIMIT 5");

        res.json({
            kpi_vuelos: vuelosRows[0].total,
            kpi_personal: personalRows[0].total,
            kpi_alertas: alertasRows[0].total,
            tabla_vuelos: ultimosVuelos
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const obtenerVuelos = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM vuelos ORDER BY hora_salida ASC');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const actualizarEstadoVuelo = async (req, res) => {
    const { id, nuevo_estado } = req.body; 

    try {
        console.log(`Actualizando Vuelo ID ${id} a estado: ${nuevo_estado}`);
        
        const [result] = await pool.query(
            'UPDATE vuelos SET estado = ? WHERE id = ?',
            [nuevo_estado, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Vuelo no encontrado" });
        }

        res.json({ message: `Vuelo ${id} actualizado a ${nuevo_estado} exitosamente.` });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al actualizar vuelo" });
    }
};

export const obtenerOperaciones = async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT * FROM operaciones 
            ORDER BY FIELD(estado, 'pendiente', 'en_proceso', 'finalizado'), fecha_hora DESC
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const actualizarOperacion = async (req, res) => {
    const { id, nuevo_estado } = req.body;

    try {
        console.log(`⚙ Operación ${id} cambia a: ${nuevo_estado}`);
        
        const [result] = await pool.query(
            'UPDATE operaciones SET estado = ? WHERE id = ?',
            [nuevo_estado, id]
        );

        if (result.affectedRows === 0) return res.status(404).json({ message: "No encontrado" });

        res.json({ message: "Estado actualizado" });
    } catch (error) {
        res.status(500).json({ error: "Error actualizando operación" });
    }
};
export const obtenerPersonal = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM trabajadores ORDER BY estado DESC, nombre ASC');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const actualizarPersonal = async (req, res) => {
    const { id, nuevo_estado } = req.body;
    try {
        await pool.query('UPDATE trabajadores SET estado = ? WHERE id = ?', [nuevo_estado, id]);
        res.json({ message: "Estado del empleado actualizado" });
    } catch (error) {
        res.status(500).json({ error: "Error actualizando personal" });
    }
};