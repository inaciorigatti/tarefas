import {
  controllerGetTasks,
  controllerGetTaskById,
  controllerCreateTask,
  controllerUpdateTask,
  controllerDeleteTask,
  controllerGetTotalHoras,
  controllerGetHorasPorStatus,
  controllerGetQuantidadePorStatus
} from "../controllers/taskController.js";

const getTaskRoutes = (app) => {
  
  app.get("/tasks", controllerGetTasks);
  app.get("/tasks/:id", controllerGetTaskById);
  app.post("/tasks", controllerCreateTask);
  app.put("/tasks/:id", controllerUpdateTask);
  app.delete("/tasks/:id", controllerDeleteTask);
  
  
  app.get("/tasks/total/horas", controllerGetTotalHoras);
  app.get("/tasks/status/:status/horas", controllerGetHorasPorStatus);
  app.get("/tasks/status/:status/quantidade", controllerGetQuantidadePorStatus);
}

export default getTaskRoutes;