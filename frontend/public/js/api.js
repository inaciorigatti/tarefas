const API_URL_BASE = "http://localhost:3000";

export const getTasksApi = async () => {
    try {
        const response = await fetch(`${API_URL_BASE}/tasks`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Erro ao buscar tarefas", error);
        throw error;
    }
}

export const getTaskByIdApi = async (id) => {
    try {
        const response = await fetch(`${API_URL_BASE}/tasks/${id}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Erro ao buscar tarefa", error);
        throw error;
    }
}

export const createTaskApi = async (task) => {
    try {
        const response = await fetch(`${API_URL_BASE}/tasks`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(task)
        });

        if (!response.ok) {
            throw new Error("Erro ao criar tarefa");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Erro ao criar tarefa", error);
        throw error;
    }
}

export const updateTaskApi = async (id, task) => {
    try {
        const response = await fetch(`${API_URL_BASE}/tasks/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(task)
        });

        if (!response.ok) {
            throw new Error("Erro ao atualizar tarefa");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Erro ao atualizar tarefa", error);
        throw error;
    }
}

export const deleteTaskApi = async (id) => {
    try {
        const response = await fetch(`${API_URL_BASE}/tasks/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Erro ao deletar tarefa");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Erro ao deletar tarefa", error);
        throw error;
    }
}

export const getTotalHorasApi = async () => {
    try {
        const response = await fetch(`${API_URL_BASE}/tasks/total/horas`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Erro ao buscar total de horas", error);
        throw error;
    }
}

export const getHorasPorStatusApi = async (status) => {
    try {
        const response = await fetch(`${API_URL_BASE}/tasks/status/${status}/horas`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Erro ao buscar horas por status", error);
        throw error;
    }
}

export const getQuantidadePorStatusApi = async (status) => {
    try {
        const response = await fetch(`${API_URL_BASE}/tasks/status/${status}/quantidade`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Erro ao buscar quantidade por status", error);
        throw error;
    }
}