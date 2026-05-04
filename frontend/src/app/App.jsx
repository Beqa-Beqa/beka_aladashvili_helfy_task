import './App.css';
import { TaskList, TaskForm } from "../components";
import { Suspense } from 'react';

function App() {
    return (<>
        <header>
            <nav className="navigation">
                <h1>Task Manager</h1>
            </nav>
        </header>
        <main>
            <Suspense fallback={<p>Loading...</p>}>
                <TaskList />
            </Suspense>
            <div className="task-form-wrapper">
                <TaskForm />
            </div>
        </main>
    </>)
};

export default App;
