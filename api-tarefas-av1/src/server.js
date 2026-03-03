import express from "express";
import { tarefas, gerarNovoId } from "./dados.js";

const app = express();
const PORTA = 3000;

// Permite receber JSON no corpo da requisição
app.use(express.json());

/*
====================================
ROTA GET - Listar todas as tarefas
====================================
*/
app.get("/tarefas", (req, res) => {
  return res.status(200).json(tarefas);
});

/*
====================================
ROTA POST - Criar nova tarefa
====================================
*/
app.post("/tarefas", (req, res) => {
  const { titulo } = req.body;

  // Validação obrigatória
  if (!titulo || titulo.trim() === "") {
    return res.status(400).json({
      erro: "Título é obrigatório."
    });
  }

  const novaTarefa = {
    id: gerarNovoId(),
    titulo: titulo.trim(),
    concluida: false
  };

  tarefas.push(novaTarefa);

  return res.status(201).json(novaTarefa);
});

/*
====================================
INICIAR SERVIDOR
====================================
*/
app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});