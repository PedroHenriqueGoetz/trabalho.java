/**
 * Renderiza a pagina de login.
 *
 * @param {import('express').Request} req - Objeto da requisicao HTTP.
 * @param {import('express').Response} res - Objeto da resposta HTTP.
 * @returns {void}
 */
exports.loginPage = (req, res) => {
    res.render('login');
};

/**
 * Valida as credenciais do usuario e cria a sessao de acesso.
 *
 * @param {import('express').Request} req - Requisicao contendo email e senha no corpo.
 * @param {import('express').Response} res - Resposta usada para redirecionar ou informar erro.
 * @returns {void}
 */
exports.login = (req, res) => {
    const { email, senha } = req.body;

    if (email === 'admin@email.com' && senha === '123') {
        req.session.user = {
            email
        };

        return res.redirect('/');
    }

    res.send('Login invalido');
};

/**
 * Encerra a sessao atual do usuario autenticado.
 *
 * @param {import('express').Request} req - Requisicao contendo a sessao ativa.
 * @param {import('express').Response} res - Resposta usada para redirecionar para o login.
 * @returns {void}
 */
exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
};
