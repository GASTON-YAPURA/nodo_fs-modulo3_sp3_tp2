
import express from 'express';
import {
    obtenerSuperheroePorIdController,//Sprint2 - TP3
    buscarSuperheroesPorAtributoController,
    obtenerSuperheroesMayoresDe30Controller,
    obtenerTodosLosSuperheroesController,//Sprint3 - TP1
    actualizarSuperheroeIdController, 
    crearNuevoSuperheroeController,
    eliminarSuperheroeIdController, 
    eliminarSuperheroeNombreController
} from '../controllers/superheroesController.mjs';

const router = express.Router();

//Sprint3 - TP1
router.get('/heroes/:id', obtenerSuperheroePorIdController);
router.get('/heroes/buscar/:atributo/:valor', buscarSuperheroesPorAtributoController);
router.get('/heores/mayores-30', obtenerSuperheroesMayoresDe30Controller);

//Sprint2 - TP3
router.get('/todos', obtenerTodosLosSuperheroesController);
router.put('/actualizar-superheroe/:id', actualizarSuperheroeIdController);
router.post('/nuevo-superheroe', crearNuevoSuperheroeController);
router.delete('/eliminar-superhroe/:id', eliminarSuperheroeIdController);
router.delete('/eliminar-superheroe/nombre/:nombre', eliminarSuperheroeNombreController);

export default router;