const Produto = require('../models/produtoModel');

/**
 * Exibe a lista de produtos cadastrados.
 *
 * @param {import('express').Request} req - Objeto da requisicao HTTP.
 * @param {import('express').Response} res - Objeto da resposta HTTP.
 * @returns {void}
 */
exports.listar = (req, res) => {
    res.render('produto', { produtos: Produto.getAll() });
};

/**
 * Renderiza o formulario de cadastro de produto.
 *
 * @param {import('express').Request} req - Objeto da requisicao HTTP.
 * @param {import('express').Response} res - Objeto da resposta HTTP.
 * @returns {void}
 */
exports.novo = (req, res) => {
    res.render('novoproduto');
};

/**
 * Recebe os dados do formulario e cria um novo produto.
 *
 * @param {import('express').Request} req - Requisicao contendo nome e preco no corpo.
 * @param {import('express').Response} res - Resposta usada para redirecionar o usuario.
 * @returns {void}
 */
exports.criar = (req, res) => {
    Produto.add(req.body);
    res.redirect('/produtos');
};

/**
 * Busca um produto pelo id e renderiza o formulario de edicao.
 *
 * @param {import('express').Request} req - Requisicao contendo o id do produto em req.params.
 * @param {import('express').Response} res - Resposta usada para renderizar a view.
 * @returns {void}
 */
exports.editar = (req, res) => {
    const produto = Produto.getById(req.params.id);
    res.render('editarproduto', { produto });
};

/**
 * Atualiza os dados de um produto existente.
 *
 * @param {import('express').Request} req - Requisicao contendo id em req.params e dados no corpo.
 * @param {import('express').Response} res - Resposta usada para redirecionar o usuario.
 * @returns {void}
 */
exports.atualizar = (req, res) => {
    Produto.update(req.params.id, req.body);
    res.redirect('/produtos');
};

/**
 * Remove um produto pelo id informado na rota.
 *
 * @param {import('express').Request} req - Requisicao contendo o id do produto em req.params.
 * @param {import('express').Response} res - Resposta usada para redirecionar o usuario.
 * @returns {void}
 */
exports.deletar = (req, res) => {
    Produto.delete(req.params.id);
    res.redirect('/produtos');
};
