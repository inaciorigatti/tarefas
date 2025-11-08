import conectarAoBanco from '../config/dbConfig.js';

const conexao = await conectarAoBanco(process.env.STRING_CONEXAO);

export const getTasks = async () => {
  const db = conexao.db("gerenciador_tarefas");
  const colecao = db.collection("tasks");
  return colecao.find().toArray();
}

export const getTaskById = async (id) => {
  const db = conexao.db("gerenciador_tarefas");
  const colecao = db.collection("tasks");
  return colecao.findOne({ _id: id });
}

export const createTask = async (novaTask) => {
  const db = conexao.db("gerenciador_tarefas");
  const colecao = db.collection("tasks");
  return colecao.insertOne(novaTask);
}

export const updateTask = async (id, taskAtualizada) => {
  const db = conexao.db("gerenciador_tarefas");
  const colecao = db.collection("tasks");
  return colecao.updateOne({ _id: id }, { $set: taskAtualizada });
}

export const deleteTask = async (id) => {
  const db = conexao.db("gerenciador_tarefas");
  const colecao = db.collection("tasks");
  return colecao.deleteOne({ _id: id });
}

export const getTasksByStatus = async (status) => {
  const db = conexao.db("gerenciador_tarefas");
  const colecao = db.collection("tasks");
  return colecao.find({ status: status }).toArray();
}