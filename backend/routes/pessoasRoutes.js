import express from "express";
import { 
    listarPessoas, 
    inserirPessoa, 
    consultarPessoa,
    alterarPessoa,
    deletarPessoa
} from "../repositories/pessoasRepository.js"; 

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const results = await listarPessoas(); 
        res.json(results);
    } catch (err) {
        console.error("Erro ao buscar pessoas:", err);
        res.status(500).json({ error: "Erro ao buscar pessoas" });
    }
});


router.post("/", async (req, res) => {

    const { nome, email, senha, telefone } = req.body; 

    if (!nome || !email || !senha || !telefone) { 
        return res.status(400).json({ error: "Preencha todos os campos obrigatórios (nome, email, senha, telefone)!" });
    }

    try {
        const insertId = await inserirPessoa({ nome, email, senha, telefone }); 
        const novaPessoa = await consultarPessoa(insertId);
        if (novaPessoa) {
            const { senha: _, ...pessoaSemSenha } = novaPessoa; 
            res.status(201).json(pessoaSemSenha);
        } else {
  
            res.status(201).json({ id: insertId, nome, email, telefone });
        }

    } catch (err) {
        console.error("Erro ao cadastrar pessoa:", err.message);
        
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: "O email fornecido já está cadastrado." });
        }
        
        res.status(500).json({ error: "Erro interno ao cadastrar pessoa" });
    }
});
router.put("/:id", async (req, res) => {
    const id = req.params.id;
    const novosDados = req.body;
    const { nome, email, telefone } = novosDados;
    if (!nome || !email || !telefone) {
        return res.status(400).json({ 
            error: "Preencha todos os campos obrigatórios para atualização: nome, email, telefone." 
        });
    }
    
    try {
        await alterarPessoa(id, novosDados);
        const pessoaAtualizada = await consultarPessoa(id); 

        if (!pessoaAtualizada) {
            return res.status(404).json({ error: "Pessoa não encontrada." });
        }
        const { senha: _, ...pessoaSemSenha } = pessoaAtualizada;

        res.json({ 
            mensagem: `Pessoa ID ${id} atualizada com sucesso.`,
            dados: pessoaSemSenha 
        });

    } catch (err) {
        console.error(`Erro ao atualizar pessoa ID ${id}:`, err);
        res.status(500).json({ error: "Erro ao atualizar pessoa" });
    }
});

router.delete("/:id", async (req, res) => {
    const id = req.params.id;
    try {
        await deletarPessoa(id);
        res.status(204).send(); 
    } catch (err) {
        console.error(`Erro ao deletar pessoa ID ${id}:`, err);
        res.status(500).json({ error: "Erro ao deletar pessoa" });
    }
});

export default router;