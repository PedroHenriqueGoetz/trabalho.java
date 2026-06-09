# Sistema de Produtos com Login

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-5.x-000000?style=for-the-badge&logo=express&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-Templates-B4CA65?style=for-the-badge)

Aplicacao web desenvolvida com Node.js, Express e EJS para gerenciamento simples de produtos. O sistema possui autenticacao por sessao, paginas protegidas e operacoes basicas de cadastro, listagem, edicao e exclusao de produtos.

## Stack Tecnologica

- Node.js
- Express.js
- EJS
- Express Session
- Body Parser
- HTML5
- CSS3

## Funcionalidades

- Login de usuario com sessao
- Protecao de rotas para usuarios nao autenticados
- Pagina inicial protegida
- Pagina "Sobre"
- Pagina "Contato"
- Listagem de produtos
- Cadastro de novos produtos
- Edicao de produtos existentes
- Exclusao de produtos
- Renderizacao de paginas usando EJS
- Arquivos estaticos servidos pela pasta `public`

## Demonstracao Visual

Adicione aqui prints ou GIFs da aplicacao funcionando.

Exemplo:

```md
![Tela de Login](./docs/login.png)
![Lista de Produtos](./docs/produtos.png)
```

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
`-- package-lock.json
```

## Pre-requisitos

Antes de comecar, voce precisa ter instalado:

- Node.js
- npm

Para verificar se ja possui os dois instalados:

```bash
node -v
npm -v
```

## Como Rodar o Projeto

Clone o repositorio:

```bash
git clone <url-do-repositorio>
```

Acesse a pasta do projeto:

```bash
cd trabalho.java
```

Instale as dependencias:

```bash
npm install
```

Inicie a aplicacao:

```bash
node apps.js
```

Acesse no navegador:

```text
http://localhost:3000
```

## Credenciais de Acesso

Use as credenciais abaixo para acessar o sistema:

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
| GET | `/` | Exibe a pagina inicial |
| GET | `/sobre` | Exibe a pagina sobre |
| GET | `/contato` | Exibe a pagina de contato |
| GET | `/produtos` | Lista os produtos |
| GET | `/produtos/novo` | Exibe o formulario de cadastro |
| POST | `/produtos/novo` | Cadastra um novo produto |
| GET | `/produtos/editar/:id` | Exibe o formulario de edicao |
| POST | `/produtos/editar/:id` | Atualiza um produto |
| GET | `/produtos/deletar/:id` | Remove um produto |

## Variaveis de Ambiente e Configuracao

Atualmente, o projeto nao utiliza arquivo `.env`. A configuracao da sessao esta definida diretamente no arquivo `apps.js`:

```js
secret: 'segredo123'
```

Para uma versao mais segura, recomenda-se usar variaveis de ambiente:

```env
PORT=3000
SESSION_SECRET=sua_chave_secreta
```

Depois, o codigo pode ser adaptado para ler essas informacoes com `process.env`.

## Observacoes

- Os produtos sao armazenados em memoria, dentro de um array no arquivo `models/produtoModel.js`.
- Ao reiniciar o servidor, os produtos cadastrados sao apagados.
- O projeto ainda nao utiliza banco de dados.
- O script `npm start` ainda nao esta configurado no `package.json`; por isso, a aplicacao deve ser iniciada com `node apps.js`.

## Autor

Desenvolvido como projeto de estudo usando Node.js, Express e EJS.
