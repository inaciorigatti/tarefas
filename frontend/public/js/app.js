import { 
    getTasksApi, 
    createTaskApi, 
    updateTaskApi, 
    deleteTaskApi,
    getTotalHorasApi,
    getHorasPorStatusApi,
    getQuantidadePorStatusApi
} from './api.js';

document.addEventListener('DOMContentLoaded', function() {
    carregarTasks();
    inicializarFormulario();
});

function inicializarFormulario() {
    const form = document.getElementById('task-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        await criarTask();
    });
}

async function criarTask() {
    const titulo = document.getElementById('titulo').value;
    const descricao = document.getElementById('descricao').value;
    const status = document.getElementById('status').value;
    const horas_estimadas = document.getElementById('horas_estimadas').value;

    if (!titulo || !descricao || !status || !horas_estimadas) {
        alert('Preencha todos os campos');
        return;
    }

    try {
        const task = {
            titulo,
            descricao,
            status,
            horas_estimadas: parseInt(horas_estimadas)
        };

        await createTaskApi(task);
        document.getElementById('task-form').reset();
        carregarTasks();
        alert('Tarefa criada com sucesso!');
    } catch (error) {
        alert('Erro ao criar tarefa');
    }
}

async function carregarTasks() {
    try {
        const tasks = await getTasksApi();
        exibirTasks(tasks);
    } catch (error) {
        console.error('Erro ao carregar tarefas:', error);
    }
}

function exibirTasks(tasks) {
    const tasksList = document.getElementById('tasks-list');
    
    if (tasks.length === 0) {
        tasksList.innerHTML = '<p class="text-muted text-center">Nenhuma tarefa encontrada</p>';
        return;
    }

    tasksList.innerHTML = tasks.map(task => `
        <div class="card task-item mb-3 task-${task.status.replace(' ', '-')}">
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <h6 class="card-title">${task.titulo}</h6>
                        <p class="card-text text-muted">${task.descricao}</p>
                        <div class="d-flex gap-2">
                            <span class="badge ${getStatusClass(task.status)}">${task.status}</span>
                            <span class="badge bg-secondary">${task.horas_estimadas}h</span>
                        </div>
                    </div>
                    <div class="btn-group">
                        <button class="btn btn-sm btn-outline-primary" onclick="editarTask('${task._id}')">Editar</button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deletarTask('${task._id}')">Excluir</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function getStatusClass(status) {
    switch (status) {
        case 'a fazer': return 'bg-danger';
        case 'em andamento': return 'bg-warning';
        case 'concluído': return 'bg-success';
        default: return 'bg-secondary';
    }
}

async function editarTask(id) {
    try {
        const task = await getTaskByIdApi(id);
        
        document.getElementById('edit-id').value = task._id;
        document.getElementById('edit-titulo').value = task.titulo;
        document.getElementById('edit-descricao').value = task.descricao;
        document.getElementById('edit-status').value = task.status;
        document.getElementById('edit-horas').value = task.horas_estimadas;
        
        const modal = new bootstrap.Modal(document.getElementById('editModal'));
        modal.show();
    } catch (error) {
        alert('Erro ao carregar tarefa para edição');
    }
}

async function atualizarTask() {
    const id = document.getElementById('edit-id').value;
    const titulo = document.getElementById('edit-titulo').value;
    const descricao = document.getElementById('edit-descricao').value;
    const status = document.getElementById('edit-status').value;
    const horas_estimadas = document.getElementById('edit-horas').value;

    try {
        const taskAtualizada = {
            titulo,
            descricao,
            status,
            horas_estimadas: parseInt(horas_estimadas)
        };

        await updateTaskApi(id, taskAtualizada);
        
        const modal = bootstrap.Modal.getInstance(document.getElementById('editModal'));
        modal.hide();
        
        carregarTasks();
        alert('Tarefa atualizada com sucesso!');
    } catch (error) {
        alert('Erro ao atualizar tarefa');
    }
}

async function deletarTask(id) {
    if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
        try {
            await deleteTaskApi(id);
            carregarTasks();
            alert('Tarefa excluída com sucesso!');
        } catch (error) {
            alert('Erro ao excluir tarefa');
        }
    }
}

async function carregarTotalHoras() {
    try {
        const data = await getTotalHorasApi();
        document.getElementById('total-horas').textContent = `${data.total_horas} horas`;
    } catch (error) {
        document.getElementById('total-horas').textContent = 'Erro ao carregar';
    }
}

async function carregarHorasPorStatus() {
    const status = document.getElementById('status-horas').value;
    try {
        const data = await getHorasPorStatusApi(status);
        document.getElementById('horas-status').textContent = `${data.total_horas} horas`;
    } catch (error) {
        document.getElementById('horas-status').textContent = 'Erro ao carregar';
    }
}

async function carregarQuantidadePorStatus() {
    const status = document.getElementById('status-quantidade').value;
    try {
        const data = await getQuantidadePorStatusApi(status);
        document.getElementById('quantidade-status').textContent = `${data.quantidade} tarefas`;
    } catch (error) {
        document.getElementById('quantidade-status').textContent = 'Erro ao carregar';
    }
}

// Exportar funções para o escopo global
window.editarTask = editarTask;
window.deletarTask = deletarTask;
window.carregarTasks = carregarTasks;
window.carregarTotalHoras = carregarTotalHoras;
window.carregarHorasPorStatus = carregarHorasPorStatus;
window.carregarQuantidadePorStatus = carregarQuantidadePorStatus;