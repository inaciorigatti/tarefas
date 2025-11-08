export const calcularTotalHoras = (tasks) => {
  return tasks.reduce((total, task) => total + task.horas_estimadas, 0);
}

export const calcularHorasPorStatus = (tasks, status) => {
  const tasksFiltradas = tasks.filter(task => task.status === status);
  return tasksFiltradas.reduce((total, task) => total + task.horas_estimadas, 0);
}

export const contarTasksPorStatus = (tasks, status) => {
  return tasks.filter(task => task.status === status).length;
}