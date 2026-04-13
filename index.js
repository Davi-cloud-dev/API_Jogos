
const express = require('express');
const app = express();
const PORT = 3000; //Porta definida

app.use(express.json());

app.get('/', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(JSON.stringify({
        mensagem: '🎉 Bem vindo a loja de Jogos!!',
        status: 'sucesso',
        timestamp: new Date().toISOString()
    }, null, 2));
});

//Produtos
let produtos = [
    { id: 1, nome: "Minecraft", desenvolvedora: "Mojang", ano: 2011, preco: 99, categoria: ["Sandbox", "Sobrevivencia", "Criacao"], nota: 9.5 },
    { id: 2, nome: "GTA V", desenvolvedora: "Rockstar", ano: 2013, preco: 150, categoria: ["Acao", "Mundo_Aberto", "Aventura"], nota: 9.8 },
    { id: 3, nome: "Roblox", desenvolvedora: "Roblox Corporation", ano: 2006, preco: 0, categoria: ["MMO_Sandbox", "Criacao", "Social"], nota: 8.0 },
    { id: 4, nome: "Among Us", desenvolvedora: "Innersloth", ano: 2018, preco: 45, categoria: ["Indie", "Social", "Multiplayer"], nota: 8.5 },
    { id: 5, nome: "Fortnite", desenvolvedora: "Epic Games", ano: 2017, preco: 0, categoria: ["Battle_Royale", "Multiplayer", "Shooter"], nota: 8.7 },
    { id: 6, nome: "The Witcher 3", desenvolvedora: "CD Projekt", ano: 2015, preco: 120, categoria: ["RPG", "Mundo_Aberto", "Aventura"], nota: 9.9 },
    { id: 7, nome: "Warzone", desenvolvedora: "Activision", ano: 2020, preco: 0, categoria: ["FPS", "Battle_Royale", "Multiplayer"], nota: 8.3 },
    { id: 8, nome: "FIFA 24", desenvolvedora: "EA Sports", ano: 2023, preco: 200, categoria: ["Esporte", "Simulacao", "Multiplayer"], nota: 7.5 },
    { id: 9, nome: "League of Legends", desenvolvedora: "Riot Games", ano: 2009, preco: 0, categoria: ["MOBA", "Multiplayer", "Competitivo"], nota: 9.0 },
    { id: 10, nome: "Elden Ring", desenvolvedora: "FromSoftware", ano: 2022, preco: 250, categoria: ["RPG", "Mundo_Aberto", "Soulslike", "Aventura", "Acao"], nota: 9.7 },
    { id: 11, nome: "Cyberpunk 2077", desenvolvedora: "CD Projekt", ano: 2020, preco: 180, categoria: ["RPG", "Futurista", "Acao", "Mundo_Aberto"], nota: 8.6 },
    { id: 12, nome: "Red Dead Redemption 2", desenvolvedora: "Rockstar", ano: 2018, preco: 220, categoria: ["Mundo_Aberto", "Acao", "Aventura", "Crime"], nota: 9.8 },
    { id: 13, nome: "Valorant", desenvolvedora: "Riot Games", ano: 2020, preco: 0, categoria: ["FPS_Tatico", "Competitivo", "Multiplayer"], nota: 8.8 },
    { id: 14, nome: "Hollow Knight", desenvolvedora: "Team Cherry", ano: 2017, preco: 60, categoria: ["Indie_Metroidvania", "Metroidvania", "Plataforma"], nota: 9.4 },
    { id: 15, nome: "God of War", desenvolvedora: "Santa Monica Studio", ano: 2018, preco: 210, categoria: ["Acao", "Aventura", "Hack_and_Slash", "Narrativo"], nota: 9.6 }
];


let proximoId = 16; // Controla próximo ID

// POST /produtos - Criar novo produto
app.post('/produtos', (req, res) => {
    const { nome, preco, categoria, desenvolvedora, ano, nota } = req.body;

    // Validação básica
    if (
        !nome ||
        typeof preco !== 'number' ||
        !categoria ||
        !desenvolvedora ||
        typeof ano !== 'number' ||
        typeof nota !== 'number'
    ) {
        return res.status(400).json({
            erro: "Dados inválidos. Envie: nome, preco (number), categoria, desenvolvedora, ano (number), nota (number)"
        });
    }

    // Garante que categoria seja array
    const categoriaArray = Array.isArray(categoria) ? categoria : [categoria];

    const novoProduto = {
        id: proximoId++,
        nome,
        preco,
        categoria: categoriaArray,
        desenvolvedora,
        ano,
        nota
    };

    produtos.push(novoProduto);

    res.status(201).json(novoProduto);
});

// GET /produtos
app.get('/produtos', (req, res) => {
    const { categoria, preco_max, preco_min, nota_min, nota_max, ordem, direcao, pagina = 1, limite = 10 } = req.query;
    
    let resultado = [...produtos];

    //Filtros
    if (categoria) {
        resultado = resultado.filter(p => p.categoria.includes(categoria));
    }

    if (preco_min) resultado = resultado.filter(p => p.preco >= parseFloat(preco_min));
    if (preco_max) resultado = resultado.filter(p => p.preco <= parseFloat(preco_max));

    if (nota_min) resultado = resultado.filter(p => p.nota >= parseFloat(nota_min));
    if (nota_max) resultado = resultado.filter(p => p.nota <= parseFloat(nota_max));

    //Ordenação
    if (ordem) {
        resultado.sort((a, b) => {
            if (ordem === 'preco') {
                return direcao === 'desc' ? b.preco - a.preco : a.preco - b.preco;
            }
            if (ordem === 'nome') {
                return direcao === 'desc'
                    ? b.nome.localeCompare(a.nome)
                    : a.nome.localeCompare(b.nome);
            }
            if (ordem === 'nota') {
                return direcao === 'desc' ? b.nota - a.nota : a.nota - b.nota;
            }
            return 0;
        });
    }

    //Paginação
    const paginaNum = parseInt(pagina);
    const limiteNum = parseInt(limite);
    const inicio = (paginaNum - 1) * limiteNum;
    const paginado = resultado.slice(inicio, inicio + limiteNum);

    //Resposta Formada
    res.setHeader('Content-Type', 'application/json');
    res.send(JSON.stringify({
        dados: paginado,
        paginacao: {
            pagina_atual: paginaNum,
            itens_por_pagina: limiteNum,
            total_itens: resultado.length,
            total_paginas: Math.ceil(resultado.length / limiteNum)
        }
    }, null, 2));
});

//GET por ID
app.get('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({ erro: "Produto não encontrado" });
    }

    res.setHeader('Content-Type', 'application/json');
    res.send(JSON.stringify(produto, null, 2));
});

//Start
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});