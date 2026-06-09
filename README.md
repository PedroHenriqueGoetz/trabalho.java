# Sistema de Produtos MVC

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-5.x-000000?style=for-the-badge&logo=express&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-Templates-B4CA65?style=for-the-badge)

Aplicacao web em Node.js e Express organizada no padrao MVC.
O projeto permite autenticar um usuario e gerenciar produtos com cadastro, listagem, edicao e exclusao.
Tambem possui documentacao interna com JSDoc em Models e Controllers para melhorar manutencao e IntelliSense no VS Code.

## Stack Tecnologica

- Node.js
- Express.js
- EJS
- Express Session
- Body Parser
- JavaScript CommonJS
- HTML5
- CSS3

## Funcionalidades

- Login com usuario e senha fixos para ambiente de estudo
- Controle de sessao com `express-session`
- Middleware para proteger rotas privadas
- Listagem de produtos
- Cadastro de produtos
- Edicao de produtos
- Exclusao de produtos
- Views renderizadas com EJS
- Documentacao JSDoc nos arquivos de Model e Controller

## Estrutura do Projeto

```text
trabalho.java/
|-- apps.js
|-- controllers/
|   |-- authController.js
|   `-- produtoController.js
|-- middlewares/
|   `-- auth.js
|-- models/
|   `-- produtoModel.js
|-- partials/
|   |-- footer.ejs
|   `-- header.ejs
|-- public/
|   `-- css/
|       `-- style.css
|-- routes/
|   |-- authRoutes.js
|   `-- produtoRoutes.js
|-- views/
|   |-- contato.ejs
|   |-- editarproduto.ejs
|   |-- home.ejs
|   |-- login.ejs
|   |-- novoproduto.ejs
|   |-- produto.ejs
|   `-- sobre.ejs
|-- package.json
|-- package-lock.json
`-- README.md
```

## Documentacao Interna

O projeto utiliza JSDoc para documentar as camadas principais:

- `models/produtoModel.js`: documenta a classe de manipulacao de produtos, parametros, retornos e excecoes.
- `controllers/produtoController.js`: documenta os metodos HTTP de produtos com tipos do Express.
- `controllers/authController.js`: documenta os metodos HTTP de autenticacao com tipos do Express.

No VS Code, ao passar o mouse sobre os metodos documentados, o editor exibe descricoes, parametros e tipos esperados.

## Pre-requisitos

Antes de rodar o projeto, instale:

- Node.js 18 ou superior
- npm
- Git

Verifique as instalacoes:

```bash
node -v
npm -v
git --version
```

## Instalacao e Execucao

Clone o repositorio:

```bash
git clone https://github.com/PedroHenriqueGoetz/trabalho.java.git
```

Acesse a pasta do projeto:

```bash
cd trabalho.java
```

Instale as dependencias:

```bash
npm install
```

Execute o projeto em modo de desenvolvimento:

```bash
node apps.js
```

Acesse no navegador:

```text
http://localhost:3000
```

## Variaveis de Ambiente

O projeto atual ainda possui configuracoes diretamente no arquivo `apps.js`, mas a estrutura recomendada para um arquivo `.env` e:

```env
PORT=3000
SESSION_SECRET=sua_chave_secreta
ADMIN_EMAIL=admin@email.com
ADMIN_PASSWORD=123
```

Nao envie senhas reais, tokens ou chaves privadas para o GitHub.

## Credenciais de Teste

```text
Email: admin@email.com
Senha: 123
```

## Rotas Principais

| Metodo | Rota | Descricao |
|---|---|---|
| GET | `/login` | Exibe a pagina de login |
| POST | `/login` | Realiza o login |
| GET | `/logout` | Encerra a sessao |
| GET | `/` | Exibe a pagina inicial protegida |
| GET | `/sobre` | Exibe a pagina sobre |
| GET | `/contato` | Exibe a pagina de contato |
| GET | `/produtos` | Lista os produtos |
| GET | `/produtos/novo` | Exibe o formulario de cadastro |
| POST | `/produtos/novo` | Cadastra um novo produto |
| GET | `/produtos/editar/:id` | Exibe o formulario de edicao |
| POST | `/produtos/editar/:id` | Atualiza um produto |
| GET | `/produtos/deletar/:id` | Remove um produto |

## Observacoes

- Os produtos sao armazenados em memoria no arquivo `models/produtoModel.js`.
- Ao reiniciar o servidor, os produtos cadastrados sao apagados.
- O projeto ainda nao utiliza banco de dados.
- A aplicacao segue uma organizacao MVC com separacao entre rotas, controllers, models e views.

## Autor

Pedro Henrique Goetz
