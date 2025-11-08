import { 
  getTasks, 
  getTaskById, 
  createTask, 
  updateTask, 
  deleteTask, 
  getTasksByStatus 
} from "../models/taskModel.js";
import { 
  calcularTotalHoras, 
  calcularHorasPorStatus, 
  contarTasksPorStatus 
} from "../utils/calculations.js";
import { ObjectId } from "mongodb";

export const controllerGetTasks = async (req, res) => {
  try {
    const tasks = await getTasks();
    res.status(200).json(tasks);
  } catch (erro) {
    console.error(erro.message);
    res.status(500).json({ "Error": "Falha ao buscar tarefas" });
  }
}

export const controllerGetTaskById = async (req, res) => {
  try {
    const id = new ObjectId(req.params.id);
    const task = await getTaskById(id);
    
    if (!task) {
      return res.status(404).json({ "Error": "Tarefa não encontrada" });
    }
    
    res.status(200).json(task);
  } catch (erro) {
    console.error(erro.message);
    res.status(500).json({ "Error": "Falha ao buscar tarefa" });
  }
}

export const controllerCreateTask = async (req, res) => {
  const { titulo, descricao, status, horas_estimadas } = req.body;
  
  if (!titulo || !descricao || !status || !horas_estimadas) {
    return res.status(400).json({ "Error": "Todos os campos são obrigatórios" });
  }

  const novaTask = {
    _id: new ObjectId(),
    titulo,
    descricao,
    status,
    horas_estimadas: parseInt(horas_estimadas),
    data_criacao: new Date()
  };

  try {
    const taskCriada = await createTask(novaTask);
    res.status(201).json(taskCriada);
  } catch (erro) {
    console.error(erro.message);
    res.status(500).json({ "Error": "Falha ao criar tarefa" });
  }
}

export const controllerUpdateTask = async (req, res) => {
  try {
    const id = new ObjectId(req.params.id);
    const taskAtualizada = req.body;
    
    const resultado = await updateTask(id, taskAtualizada);
    
    if (resultado.matchedCount === 0) {
      return res.status(404).json({ "Error": "Tarefa não encontrada" });
    }
    
    res.status(200).json({ "message": "Tarefa atualizada com sucesso" });
  } catch (erro) {
    console.error(erro.message);
    res.status(500).json({ "Error": "Falha ao atualizar tarefa" });
  }
}

export const controllerDeleteTask = async (req, res) => {
  try {
    const id = new ObjectId(req.params.id);
    const resultado = await deleteTask(id);
    
    if (resultado.deletedCount === 0) {
      return res.status(404).json({ "Error": "Tarefa não encontrada" });
    }
    
    res.status(200).json({ "message": "Tarefa deletada com sucesso" });
  } catch (erro) {
    console.error(erro.message);
    res.status(500).json({ "Error": "Falha ao deletar tarefa" });
  }
}

export const controllerGetTotalHoras = async (req, res) => {
  try {
    const tasks = await getTasks();
    const totalHoras = calcularTotalHoras(tasks);
    res.status(200).json({ total_horas: totalHoras });
  } catch (erro) {
    console.error(erro.message);
    res.status(500).json({ "Error": "Falha ao calcular total de horas" });
  }
}

export const controllerGetHorasPorStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const tasks = await getTasks();
    const horasStatus = calcularHorasPorStatus(tasks, status);
    res.status(200).json({ status, total_horas: horasStatus });
  } catch (erro) {
    console.error(erro.message);
    res.status(500).json({ "Error": "Falha ao calcular horas por status" });
  }
}

export const controllerGetQuantidadePorStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const tasks = await getTasks();
    const quantidade = contarTasksPorStatus(tasks, status);
    res.status(200).json({ status, quantidade });
  } catch (erro) {
    console.error(erro.message);
    res.status(500).json({ "Error": "Falha ao contar tarefas por status" });
  }
}