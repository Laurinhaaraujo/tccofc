import { conection } from "../conection.js";

async function listar() {
    const [rows] = await conection.query("SELECT * FROM produtos"); 
    return rows;
}

async function consultar(id) {
    const [rows] = await conection.query("SELECT * FROM produtos WHERE id = ?", [id]);
    return rows[0];
}

async function inserir(novoProduto) {
    const { nome, preco, descricao } = novoProduto;
    const comando = `INSERT INTO produtos (nome, preco, descricao) VALUES (?, ?, ?)`;
    const [info] = await conection.query(comando, [nome, preco, descricao]);
    return info.insertId;
}

async function alterar(id, novosDados) {
    const { nome, preco, descricao } = novosDados;
    const comando = `
        UPDATE produtos
        SET nome = ?, preco = ?, descricao = ?
        WHERE id = ?
    `;
    await conection.query(comando, [nome, preco, descricao, id]);
}

async function deletar(id) {
    const comando = `DELETE FROM produtos WHERE id = ?`;
    await conection.query(comando, [id]);
}

export default { listar, consultar, inserir, alterar, deletar };