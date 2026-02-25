import db from "../config/db.js";
import express from 'express';

const app = express();


app.use(express.json());




export async function criarTurma(req, res) {
    try {
        const { turma_nome, aluno_id } = req.body;
        
        if (!turma_nome || !aluno_id)
            return res.status(400).json({ erro: "Nome da turma e ID do aluno são obrigatórios" });

        await db.execute(
            "INSERT INTO TbTurma (turma_nome, aluno_id) VALUES (?, ?)",
            [turma_nome, aluno_id]
        );

        res.status(201).json({ mensagem: "Turma vinculada ao aluno com sucesso!" });
    } catch (err) {
        // Se o aluno_id não existir no banco o catch acha o erro de Foreign Key
        res.status(500).json({ erro: "Erro ao criar turma. Verifique se o aluno_id existe." });
    }
}

export async function listarTurmas(req, res) {
    try {
        const [rows] = await db.execute("SELECT * FROM TbTurma");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ erro: "Erro ao listar turmas" });
    }
}

export async function obterTurma(req, res) {
    try {
        const [rows] = await db.execute("SELECT * FROM TbTurma WHERE turma_id = ?", [
            req.params.id,
        ]);

        if (rows.length === 0)
            return res.status(404).json({ erro: "Turma não encontrada" });

        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
}

export async function atualizarTurma(req, res) {
    try {
        const { turma_nome } = req.body;

        if (!turma_nome)
            return res.status(400).json({ erro: "O campo nome da turma é obrigatório" });

        const [result] = await db.execute(
            "UPDATE TbTurma SET turma_nome = ? WHERE turma_id = ?",
            [turma_nome, req.params.id]
        );

        if (result.affectedRows === 0)
            return res.status(404).json({ erro: "Turma não encontrada para atualizar" });

        res.json({ mensagem: "Turma atualizada com sucesso!" });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
}

export async function removerTurma(req, res) {
    try {
        const [result] = await db.execute("DELETE FROM TbTurma WHERE turma_id = ?", [
            req.params.id
        ]);

        if (result.affectedRows === 0)
            return res.status(404).json({ erro: "Turma não encontrada para deletar" });

        res.json({ mensagem: "Turma deletada com sucesso!" });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
}