import express from "express";
import { conection } from "../conection.js"; 
import { listarPessoas } from "../repositories/pessoasRepository.js";

const router = express.Router();


router.get("/stats", async (req, res) => {
    try {
        const [vendas] = await conection.query("SELECT SUM(valor_total) AS totalVendas FROM pedidos");
        const [cadastros] = await conection.query("SELECT COUNT(*) AS novosCadastros FROM pessoas");
        const [pedidos] = await conection.query(
            "SELECT COUNT(*) AS pedidosHoje FROM pedidos WHERE DATE(data_pedido) = CURDATE()"
        );

        res.json({
            totalVendas: vendas[0].totalVendas || 0,
            novosCadastros: cadastros[0].novosCadastros || 0,
            pedidosHoje: pedidos[0].pedidosHoje || 0,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao buscar estatísticas" });
    }
});

router.get("/vendas", async (req, res) => {
    try {
        const [rows] = await conection.query(`
            SELECT 
                p.nome, 
                COUNT(pe.id) AS unidades_vendidas, 
                SUM(p.preco) AS total_arrecadado_estimado 
            FROM pedidos pe
            JOIN produtos p ON pe.produto_id = p.id
            GROUP BY p.nome
            ORDER BY total_arrecadado_estimado DESC
        `);
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao buscar dados de vendas" });
    }
});

router.get("/pessoas", async (req, res) => {
    try {
        const pessoas = await listarPessoas(); 
        res.json(pessoas);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao buscar lista de pessoas" });
    }
});

export default router;