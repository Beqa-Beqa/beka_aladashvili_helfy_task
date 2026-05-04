const BASE_URL = "http://127.0.0.1:4000";

export const getTasksPromise = () => fetch(`${BASE_URL}/api/tasks`).then(r => r.json());

export const createTaskPromise = (task) => {
    return fetch(`${BASE_URL}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task),
    }).then(async r => {
        const data = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(data.message ?? `HTTP ${r.status}`);
        return data;
    });
}

export const editTaskPromise = (taskId, newTaskData) => {
    return fetch(`${BASE_URL}/api/tasks/${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTaskData)
    }).then(async r => {
        const data = await r.json().catch(() => {});
        if(!r.ok) throw new Error(data.message ?? `HTTP ${r.status}`);
        return data;
    })
}

export const taskCompletionTogglePromise = (taskId) => {
    return fetch(`${BASE_URL}/api/tasks/${taskId}/toggle`, {
        method: "PATCH",
    }).then(async r => {
        const data = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(data.message ?? `HTTP ${r.status}`);
        return data;
    });
}

export const taskDeletionPromise = (taskId) => {
    return fetch(`${BASE_URL}/api/tasks/${taskId}`, {
        method: "DELETE",
    }).then(async r => {
        const data = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(data.message ?? `HTTP ${r.status}`);
    });
}