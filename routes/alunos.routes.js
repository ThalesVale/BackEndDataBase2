import { criarAluno, listarAlunos, buscarAlunoPorId, atualizarAluno, removerAluno } 
from "../controller/alunos.controller.js";
import express from "express"


const route = express.Router();
route.post("/", criarAluno);
route.get("/", listarAlunos);
route.get("/:id", buscarAlunoPorId);
route.put("/:id", atualizarAluno);
route.delete("/:id", removerAluno);


export default route