import express from 'express';
import { procesarConsulta } from '../controllers/consultasController.js';
import { obtenerVuelos, actualizarEstadoVuelo ,actualizarOperacion,obtenerOperaciones,obtenerPersonal,actualizarPersonal,obtenerDatosDashboard} from '../controllers/accionesController.js';
const router = express.Router();

router.get('/dashboard', obtenerDatosDashboard);
router.post('/chat', procesarConsulta);
router.get('/vuelos', obtenerVuelos);            
router.post('/vuelos/actualizar', actualizarEstadoVuelo);
router.get('/operaciones', obtenerOperaciones);
router.post('/operaciones/actualizar', actualizarOperacion);
router.get('/personal', obtenerPersonal);
router.post('/personal/actualizar', actualizarPersonal);

export default router;