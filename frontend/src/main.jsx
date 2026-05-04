import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './app/App.jsx';
import TaskContext from "./contexts/TasksContext.jsx";
import ViewportContext from './contexts/ViewportContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ViewportContext.Provider>
      <TaskContext.Provider>
        <App />
      </TaskContext.Provider>
    </ViewportContext.Provider>
  </StrictMode>,
);
