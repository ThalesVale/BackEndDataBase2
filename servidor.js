// ============================
//  Dependências
// ============================
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import alunosRoutes from "./routes/alunos.routes.js"
import turmasRoutes from "./routes/turma.routes.js"


//  Configuração do servidor
// ============================
const app = express();
app.use(cors());
app.use(bodyParser.json());


app.use("/alunos", alunosRoutes)
app.use("/turmas", turmasRoutes)





//  Inicia o servidor

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));