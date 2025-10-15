const express = require("express");
const app = express();
app.use(express.json());

let produtos = [
  { id: 1, nome: "Mouse", preco: 25.0 },
  { id: 2, nome: "Teclado", preco: 80.0 },
  { id: 3, nome: "Cabo HDMI", preco: 15.0 },
  { id: 4, nome: "Cabo tipo C", preco: 15.0 },
];


app.get("/produtos/quantidade", (req, res) => {
  res.json({ quantidade: produtos.length });
});

app.get("/produtos/primeiro", (req, res) => {
  res.json(produtos[0]);
});

app.get("/produtos/ultimo", (req, res) => {
  res.json(produtos[produtos.length - 1]);
});

app.get("/produtos/estatisticas", (req, res) => {
  const media =
    produtos.reduce((soma, p) => soma + p.preco, 0) / produtos.length;
  res.json({ mediaPreco: media.toFixed(2) });
});


app.post("/produtos/lote", (req, res) => {
  const novos = req.body.map((p, i) => ({
    id: produtos.length + i + 1,
    ...p,
  }));
  produtos.push(...novos);
  res.status(201).json(novos);
});


app.get("/produtos", (req, res) => {
  res.json(produtos);
});


app.get("/produtos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const produto = produtos.find((p) => p.id === id);
  if (produto) res.json(produto);
  else res.status(404).json({ erro: "Produto não encontrado" });
});


app.get("/produtos/:nome/:valor", (req, res) => {
  const valor = parseInt(req.params.valor);
  const filtrados = produtos.filter((p) => p.preco <= valor);
  res.json(filtrados);
});


app.post("/produtos", (req, res) => {
  const novo = { id: produtos.length + 1, ...req.body };
  produtos.push(novo);
  res.status(201).json(novo);
});


app.put("/produtos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = produtos.findIndex((p) => p.id === id);
  if (index !== -1) {
    produtos[index] = { id, ...req.body };
    res.json(produtos[index]);
  } else res.status(404).json({ erro: "Produto não encontrado" });
});

app.delete("/produtos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  produtos = produtos.filter((p) => p.id !== id);
  res.json({ mensagem: "Produto removido com sucesso" });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
