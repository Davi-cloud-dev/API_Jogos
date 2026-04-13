# Contexto
Trabalho da faculdade UNIFIL dada pelo professor Tiago Galvão. 

# API de Jogos

API desenvolvida com Node.js e Express para listar e consultar uma lista de jogos virtuais. Você pode tanto obter a lista completa com todos os 15 jogos disponíveis, quanto filtrar por id, nome, desenvolvedor, ano, gênero e nota.

# Como rodar o projeto
## Verificar se possui todas as dependências
1. Verificar se possui o VSCode e Postman instalados
2. Se possuir o VSCode, verifique na aba de extensões se possui ES7+ React/Redux e REST Client
3. Abra o prompt de comando do seu computador
4. Verificar se possui Node.js e npm: use os comandos node --version e npm --version. Se estiver instalado aparecerá o número da versão
5. Verificar se possui o Git (Controle de Versão): use o comando git --version e verifique se aparecer o número da versão

### Caso não possua
1. Instalar VScode: https://code.visualstudio.com
2. Instalar as extensões ES7+ React/Redux e REST Client
3. Instalar e logar no Postman: https://www.postman.com/downloads/
4. Instalar Node.js e npm: https://nodejs.org
5. Instalar Git: https://git-scm.com
6. Verificar as instalações do 4 e 5 com os comandos visto acima

## Após isso...

1. Instale a pasta ou clone com "git clone (link-do-repositorio)"

2. Em um Prompt de Comando use o comando "cd " e a localização da pasta

3. use o comando "npm install"

4. Abra a pasta no VSCode

5. Em index.js, no canto superior esquerdo clique em "Terminal" e depois clique em "New Terminal"

6. No terminal criado, use o comando "npm run dev"

7. Abra o Postman e crie uma nova requisição.

8. No campo de URL, você pode inserir os endpoints da API que serão vistos a seguir.

## Como usar a API de Jogos
### Uso do GET
#### Home da API
```
GET http://localhost:3000
```

#### Listar todos os jogos

```
GET http://localhost:3000/produtos
```

#### Buscar por ID

```
GET http://localhost:3000/produtos/:id
```

Exemplo pegando o jogo de ID 3:

```
http://localhost:3000/produtos/3
```

---

#### Filtrar por categoria
Usando a categoria RPG como exemplo:

```
GET http://localhost:3000/produtos?categoria=RPG
```

---

#### Ordenar resultados

```
GET http://localhost:3000/produtos?ordem=nome
GET http://localhost:3000/produtos?ordem=nota&direcao=desc
```

O primeiro ele ordena por nome, em ordem alfabética, o segundo ele ordena pela nota, mas faz isso de ordem decrescente. Os dois podem ser configuráveis como preferir
---

#### Paginação

```
GET http://localhost:3000/produtos?pagina=1&limite=5
```

Pega o produto da primeira página com o máximo de 5 jogos, também configurável como preferir
---

### Uso do POST
Cria um novo produto

1. No Postman aberto, mude a categoria de "get" para "post"
2. Coloque no campo de URL: http://localhost:3000/api/produtos
3. Embaixo da URL, clique em "Body" e depois em "raw"
4. Agora você pode colocar qualquer post que desejar, aqui está um exemplo de post:

{
  "nome": "Novo Jogo",
  "preco": 100,
  "categoria": ["Acao"],
  "desenvolvedora": "Empresa X",
  "ano": 2024,
  "nota": 9.0
}

5. Ao usar o GET na aba de produtos, o jogo criado estará lá.

## Parâmetros disponíveis

| Parâmetro | Descrição           |
| --------- | ------------------- |
| categoria | Filtra por gênero   |
| preco_min | Preço mínimo        |
| preco_max | Preço máximo        |
| nota_min  | Nota mínima         |
| nota_max  | Nota máxima         |
| ordem     | nome, preco ou nota |
| direcao   | asc ou desc         |
| pagina    | número da página    |
| limite    | itens por página    |

## Observação
O número da porta localhost default é 3000, mas caso você queira mudar isso, basta dentro do VSCode ir em "index.js" e mudar o número da terceira linha, o valor da constante "PORT". Outro detalhe importante é que caso mude o número da porta, os GETs visto acimas são para a porta 3000, então não se esqueça de mudá-los também.

# Evidências

As capturas de tela dos testes estão no arquivo TestesAPIREST.pdf.

A collection do Postman está no arquivo postman_collection.json.

# Tecnologias

* Node.js
* Express

---

# Autor

Davi Gongora Ribeiro