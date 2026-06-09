import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
export const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

export const dbSchema = `
Operaciones LATAM Airlines
 TABLA: vuelos
   - id (INT): Identificador único interno.
   - numero_vuelo (VARCHAR): Código comercial (ej: LA2405, LA500).
   - origen (VARCHAR): Ciudad de salida.
   - destino (VARCHAR): Ciudad de llegada.
   - estado (ENUM): 'activo', 'cancelado', 'demorado', 'programado'.
   - hora_salida (DATETIME): Fecha y hora del despegue.
   - modelo_avion (VARCHAR): Tipo de aeronave (ej: Airbus A320, Boeing 787).
   - puerta_embarque (VARCHAR): Gate asignado (ej: A12, B05).
   - pasajeros_abordo (INT): Cantidad de personas en el vuelo.

 TABLA: trabajadores
   - id (INT): Identificador único.
   - nombre (VARCHAR): Nombre completo.
   - puesto (VARCHAR): Cargo (Piloto, Azafata, Mecánico).
   - salario (DECIMAL): Sueldo mensual.
   - fecha_ingreso (DATE): Antigüedad.
   - estado (ENUM): 'activo', 'inactivo' (baja/vacaciones).
   - email (VARCHAR): Correo corporativo para contacto.
   - base_aeropuerto (VARCHAR): Ciudad base (LIM, SCL, MIA).
   - horas_vuelo (INT): Experiencia acumulada (solo pilotos/tripulación).

 TABLA: operaciones (Servicios en tierra)
   - id (INT): Identificador único.
   - tipo_operacion (VARCHAR): Qué se está haciendo (Limpieza, Combustible, Catering).
   - encargado (VARCHAR): Nombre del responsable de la tarea.
   - estado (ENUM): 'pendiente', 'en_proceso', 'finalizado'.
   - fecha_hora (DATETIME): Momento del registro.
   - vuelo_id (INT): ID del vuelo relacionado (Relación con tabla vuelos).
   - prioridad (ENUM): 'alta', 'media', 'baja'.
   - notas (TEXT): Observaciones o detalles técnicos extra.

REGLAS PARA LA IA:
- Si preguntan por un vuelo específico, busca por 'numero_vuelo' o 'destino'.
- Si preguntan "dame el contacto", busca el campo 'email'.
- Si preguntan por prioridades, filtra por la columna 'prioridad'.
`;