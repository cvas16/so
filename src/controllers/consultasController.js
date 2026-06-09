import pool from '../config/database.js';
import { model, dbSchema } from '../config/aiModel.js';

export const procesarConsulta = async (req, res) => {
    const { message } = req.body;

    try {
        console.log(`Módulo Consulta: Recibiendo "${message}"`);

        const sqlPrompt = `
        Eres un experto SQL. Convierte la pregunta en consulta MySQL.
        Esquema: ${dbSchema}
        Pregunta: "${message}"
        Regla: Responde SOLO con el código SQL SELECT.
        `;
        
        const resultSQL = await model.generateContent(sqlPrompt);
        let sqlQuery = resultSQL.response.text().replace(/```sql|```/g, "").trim();

        if (!sqlQuery.toUpperCase().startsWith('SELECT')) {
            return res.json({ reply: "Solo puedo consultar información." });
        }

        const [rows] = await pool.execute(sqlQuery);

        const humanizePrompt = `
        Actúa como asistente de LATAM.
        Pregunta: "${message}"
        Datos: ${JSON.stringify(rows)}
        Responde profesionalmente.
        `;

        const resultFinal = await model.generateContent(humanizePrompt);
        res.json({ reply: resultFinal.response.text() });

    } catch (error) {
        console.error(error);
        res.status(500).json({ reply: "Error en el módulo de consultas." });
    }
};