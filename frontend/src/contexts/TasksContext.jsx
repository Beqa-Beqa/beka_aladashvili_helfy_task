import { createContext, use, useMemo, useState } from "react";
import { getTasksPromise, createTaskPromise, taskCompletionTogglePromise, taskDeletionPromise, editTaskPromise } from "../resources";

const TaskContext = createContext({
    promises: {},
    actions: {},
    stateInvalidator: () => {}
});

const TaskContextProvider = ({ children }) => {
    const [invalidate, setInvalidate] = useState(false);
    const tasksPromise = useMemo(getTasksPromise, [invalidate]);
    const stateInvalidator = () => setInvalidate((prev) => !prev);

    return <TaskContext.Provider value={{
        promises: { tasksPromise }, 
        actions: { createTaskPromise, taskCompletionTogglePromise, taskDeletionPromise, editTaskPromise },
        stateInvalidator
    }}>
        {children}
    </TaskContext.Provider>
};


export default {
    Provider: TaskContextProvider,
    Context: TaskContext
}