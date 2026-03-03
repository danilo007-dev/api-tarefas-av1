// Array em memória (sem banco de dados)
export const tarefas = [
  { id: 1, titulo: "Estudar Node", concluida: false },
  { id: 2, titulo: "Fazer telas no Figma", concluida: true }
];

// Função para gerar novo ID
export function gerarNovoId() {
  if (tarefas.length === 0) {
    return 1;
  }

  const ultimoId = tarefas[tarefas.length - 1].id;
  return ultimoId + 1;
}