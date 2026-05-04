import { use, useState } from "react";
import "./TaskForm.css";
import TasksContext from "../../contexts/TasksContext";

const blankForm = {
    title: "",
    description: "",
    priority: "medium",
};

const TaskForm = ({ task = null, onSubmitted }) => {
    const isEdit = task !== null;
    const { actions, stateInvalidator } = use(TasksContext.Context);

    const [form, setForm] = useState(() =>
        isEdit
            ? { title: task.title, description: task.description, priority: task.priority }
            : blankForm
    );
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);
        try {
            const fields = {
                title: form.title.trim(),
                description: form.description.trim(),
                priority: form.priority,
            };

            if (isEdit) {
                // Preserve the existing completed state — the form doesn't
                // edit it; toggling completion is its own button on the card.
                await actions.editTaskPromise(task.id, {
                    ...fields,
                    completed: task.completed,
                });
            } else {
                await actions.createTaskPromise({
                    ...fields,
                    id: Date.now(),
                    completed: false,
                });
                setForm(blankForm);
            }

            stateInvalidator();
            onSubmitted?.();
        } catch (err) {
            setError(err.message ?? (isEdit ? "Failed to update task" : "Failed to create task"));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h2 className="task-form__heading">{isEdit ? "Edit task" : "New task"}</h2>

            <label className="task-form__field">
                <span>Title</span>
                <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />
            </label>

            <label className="task-form__field">
                <span>Description</span>
                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={3}
                    required
                />
            </label>

            <label className="task-form__field">
                <span>Priority</span>
                <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </label>

            {error && <p className="task-form__error" role="alert">{error}</p>}

            <button
                type="submit"
                className="task-form__submit"
                disabled={submitting}
            >
                {submitting
                    ? (isEdit ? "Saving..." : "Creating...")
                    : (isEdit ? "Save changes" : "Create task")}
            </button>
        </form>
    );
};

export default TaskForm;