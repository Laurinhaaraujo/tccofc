import express from "express";
import produtosRepository from "../repositories/produtosRepository.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const produtos = await produtosRepository.listar();
        res.json(produtos);
    } catch (err) {
        res.status(500).json({ error: "Erro ao listar produtos" });
    }
});

router.get("/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const produto = await produtosRepository.consultar(id);
        if (produto) {
            res.json(produto);
        } else {
            res.status(404).json({ error: "Produto não encontrado" });
        }
    } catch (err) {
        res.status(500).json({ error: "Erro ao consultar produto" });
    }
});

router.post("/", async (req, res) => {
    const { nome, preco, descricao } = req.body;
    if (!nome || !preco || !descricao) {
        return res.status(400).json({ error: "Preencha todos os campos obrigatórios para o produto" });
    }
    try {
        const newId = await produtosRepository.inserir({ nome, preco, descricao });
        res.status(201).json({ id: newId, nome, preco });
    } catch (err) {
        res.status(500).json({ error: "Erro ao criar produto" });
    }
});

router.put("/:id", async (req, res) => {
    const id = req.params.id;
    const { nome, preco, descricao } = req.body;
    if (!nome || !preco || !descricao) {
        return res.status(400).json({ error: "Preencha todos os campos obrigatórios para a alteração do produto" });
    }
    try {
        await produtosRepository.alterar(id, { nome, preco, descricao });
        res.json({ mensagem: `Produto ID ${id} atualizado com sucesso` });
    } catch (err) {
        res.status(500).json({ error: "Erro ao atualizar produto" });
    }
});

router.delete("/:id", async (req, res) => {
    const id = req.params.id;
    try {
        await produtosRepository.deletar(id);
        res.status(204).send(); 
    } catch (err) {
        res.status(500).json({ error: "Erro ao deletar produto" });
    }
});

export default router;