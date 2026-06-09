/**
 * Representa um produto cadastrado no sistema.
 *
 * @typedef {Object} Produto
 * @property {number} id - Identificador unico do produto.
 * @property {string} nome - Nome do produto.
 * @property {string|number} preco - Preco informado para o produto.
 */

/**
 * Dados recebidos dos formularios de cadastro e edicao de produtos.
 *
 * @typedef {Object} ProdutoInput
 * @property {string} nome - Nome do produto.
 * @property {string|number} preco - Preco informado para o produto.
 */

let produtos = [];

/**
 * Model responsavel por manipular os dados dos produtos em memoria.
 * Em uma aplicacao com banco de dados, esta classe concentraria as consultas
 * e operacoes de persistencia.
 */
class ProdutoModel {
    /**
     * Retorna todos os produtos cadastrados.
     *
     * @returns {Produto[]} Lista de produtos armazenados em memoria.
     */
    getAll() {
        return produtos;
    }

    /**
     * Busca um produto pelo identificador.
     *
     * @param {string|number} id - Identificador do produto.
     * @returns {Produto|undefined} Produto encontrado ou undefined.
     */
    getById(id) {
        return produtos.find((produto) => produto.id == id);
    }

    /**
     * Adiciona um novo produto na lista em memoria.
     *
     * @param {ProdutoInput} produto - Dados do produto que sera cadastrado.
     * @returns {Produto} Produto cadastrado com id gerado.
     * @throws {Error} Quando nome ou preco nao forem informados.
     */
    add(produto) {
        if (!produto.nome || !produto.preco) {
            throw new Error('Nome e preco sao obrigatorios.');
        }

        const novoProduto = {
            ...produto,
            id: Date.now()
        };

        produtos.push(novoProduto);
        return novoProduto;
    }

    /**
     * Atualiza os dados de um produto existente.
     *
     * @param {string|number} id - Identificador do produto.
     * @param {ProdutoInput} novoProduto - Novos dados do produto.
     * @returns {Produto|null} Produto atualizado ou null se nao encontrado.
     * @throws {Error} Quando nome ou preco nao forem informados.
     */
    update(id, novoProduto) {
        if (!novoProduto.nome || !novoProduto.preco) {
            throw new Error('Nome e preco sao obrigatorios.');
        }

        const produto = this.getById(id);

        if (!produto) {
            return null;
        }

        produto.nome = novoProduto.nome;
        produto.preco = novoProduto.preco;

        return produto;
    }

    /**
     * Remove um produto da lista em memoria.
     *
     * @param {string|number} id - Identificador do produto.
     * @returns {boolean} Retorna true quando o produto foi removido.
     */
    delete(id) {
        const quantidadeInicial = produtos.length;
        produtos = produtos.filter((produto) => produto.id != id);

        return produtos.length < quantidadeInicial;
    }
}

module.exports = new ProdutoModel();
