import { use, useState } from "react";
import TasksContext from "../../contexts/TasksContext";
import Modal from "../Modal/Modal";
import TaskForm from "../TaskForm/TaskForm";
import "./TaskItem.css";

const PRIORITY_LABELS = {
    low: "Low",
    medium: "Medium",
    high: "High",
};

const TaskItem = ({ task, className = "" }) => {
    const { actions, stateInvalidator } = use(TasksContext.Context);
    const [editModal, toggleEditModal] = useState(false);

    const formattedDate = task.createdAt
        ? new Date(task.createdAt).toLocaleDateString()
        : "";

    const handleTaskDelete = async (taskId) => {
        try {
            await actions.taskDeletionPromise(taskId);
            stateInvalidator();
        } catch (err) {
            console.error(err);
        }
    };

    const handleTaskComplete = async (taskId) => {
        try {
            await actions.taskCompletionTogglePromise(taskId);
            stateInvalidator();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <article
            className={`task-item${task.completed ? " task-item--completed" : ""} ${className}`.trim()}
        >
            <header className="task-item__header">
                <span
                    className={`task-item__priority task-item__priority--${task.priority}`}
                >
                    {PRIORITY_LABELS[task.priority] ?? task.priority}
                </span>
                <h3 className="task-item__title">{task.title}</h3>
            </header>
            <p className="task-item__description">{task.description}</p>
            <footer className="task-item__footer">
                {formattedDate && (
                    <time className="task-item__date" dateTime={task.createdAt}>
                        {formattedDate}
                    </time>
                )}
                {task.completed && <span className="task-item__status">Done</span>}

                <div className="task-item__buttons">
                    <button onClick={() => toggleEditModal(true)}>
                        Edit
                    </button>
                    <button onClick={() => handleTaskComplete(task.id)}>
                        {task.completed ? "Mark as incomplete" : "Mark as complete"}
                    </button>
                    <button onClick={() => handleTaskDelete(task.id)}>
                        Delete
                    </button>
                </div>
            </footer>

            <Modal isOpen={editModal} onClose={() => toggleEditModal(false)}>
                <TaskForm
                    task={task}
                    onSubmitted={() => toggleEditModal(false)}
                />
            </Modal>
        </article>
    );
};

export default TaskItem;