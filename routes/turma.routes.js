import {listarTurmas,  criarTurma, atualizarTurma, removerTurma, obterTurma} 
from '../controller/turma.controller.js'
import express from "express"

const route = express.Router();
route.get('/', listarTurmas);
route.get('/:id', obterTurma);
route.post('/', criarTurma);
route.put('/:id', atualizarTurma);
route.delete('/:id', removerTurma);

// Rota especial: turmas de um aluno específico


export default route