
import db from "../config/db.js";
import express from 'express';

const app = express();


app.use(express.json());

export async function listarAlunos(req, res) {
    try {
        const [rows, fields] = await db.query('SELECT * FROM tbaluno');
        
        res.json(rows);
    } catch (error) {
        console.error('Erro ao buscar alunos:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
};

export async function buscarAlunoPorId(req, res) {
    const alunoId = req.params.id;
    try {
        const [rows] = await db.query('SELECT * FROM tbaluno WHERE aluno_id = ?', [alunoId]);
        
        if (rows.length === 0) {
            return res.status(404).json({ erro: 'Aluno não encontrado' });
        }
        
        res.json(rows[0]);
    } catch (error) {
        console.error('Erro ao buscar aluno:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
};
export async function criarAluno(req, res) {
    const { nome } = req.body;
    
    if (!nome) {
        return res.status(400).json({ erro: 'Nome é obrigatório' });
    }
    
    db.query(
        'INSERT INTO tbaluno (aluno_nome) VALUES (?)',
        [nome],
        (err, result) => {
            if (err) {
                return res.status(500).json({ erro: 'Erro no banco de dados' });
            }
            
            res.status(201).json({ 
                id: result.insertId, 
                nome: nome,
                mensagem: 'Aluno criado com sucesso!' 
            });
        }
    );
};

export async function atualizarAluno(req, res) {
    const id = req.params.id;
    const { nome } = req.body;
    
    if (!nome) {
        return res.status(400).json({ erro: 'Nome é obrigatório' });
    }
    
    db.query(
        'UPDATE tbaluno SET aluno_nome = ? WHERE aluno_id = ?',
        [nome, id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ erro: 'Erro no banco de dados' });
            }
            
            if (result.affectedRows === 0) {
                return res.status(404).json({ erro: 'Aluno não encontrado' });
            }
            
            res.json({ 
                id: id, 
                nome: nome,
                mensagem: 'Aluno atualizado com sucesso!' 
            });
        }
    );
};


export async function removerAluno(req, res) {
    const id = req.params.id;
    db.query(
        'DELETE FROM tbaluno WHERE aluno_id = ?',
        [id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ erro: 'Erro no banco de dados' });
            }
            
            if (result.affectedRows === 0) {
                return res.status(404).json({ erro: 'Aluno não encontrado' });
            }
            
            res.json({ mensagem: 'Aluno removido com sucesso!' });
        }
    );
};
// app.get('/alunos/:id/turmas', async (req, res) => {
//     const alunoId = req.params.id;
//     try {
        
//         const [rows] = await db.query(
//             'SELECT t.* FROM tbturma t WHERE t.aluno_id = ?',
//             [alunoId]
//         );
//         res.json(rows);
//     } catch (error) {
//         console.error('Erro ao buscar turmas:', error);
//         res.status(500).json({ erro: 'Erro interno do servidor' });
//     }
// });


