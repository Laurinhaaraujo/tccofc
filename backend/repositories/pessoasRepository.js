import { conection } from "../conection.js";

export async function listarPessoas() {

    const comando = `SELECT id, nome, email, telefone, tipo FROM pessoas ORDER BY nome`;
    let [registros] = await conection.query(comando);
    return registros;
}


export async function consultarPessoa(id) {

    const comando = `SELECT id, nome, email, telefone, tipo FROM pessoas WHERE id = ?`;
    let [registros] = await conection.query(comando, [id]);
    return registros[0];
}
export async function inserirPessoa(novoRegistro) {
    const comando = `
        INSERT INTO pessoas (nome, email, senha, telefone, tipo)
        VALUES (?, ?, ?, ?, 'cliente')
    `;
    let [info] = await conection.query(comando, [
        novoRegistro.nome,
        novoRegistro.email,
        novoRegistro.senha,
        novoRegistro.telefone
    ]);
    return info.insertId;
}

export async function buscarPorEmailESenha(email, senha) {

    const comando = `
        SELECT id, nome, email, telefone, tipo FROM pessoas
        WHERE email = ? AND senha = ?
    `;
    let [registros] = await conection.query(comando, [email, senha]);
    return registros[0];
}

export async function alterarPessoa(id, novosDados) {
    const { nome, email, telefone } = novosDados;
    const comando = `
        UPDATE pessoas
        SET nome = ?, email = ?, telefone = ?
        WHERE id = ?
    `;
    await conection.query(comando, [nome, email, telefone, id]);
}

export async function deletarPessoa(id) {
    const comando = `DELETE FROM pessoas WHERE id = ?`;
    await conection.query(comando, [id]);
}