import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap-icons/font/bootstrap-icons.min.css";

import InputButton from "./components/InputButton";
import TaskComponent from './components/TaskComponent';
import Task from './models/Task';
import "./App.css";
import { useEffect, useState } from 'react';


const App = () => {
    const [tasks, setTasks] = useState([]);

    const addNewTask = (content) => {
        console.log("OK");
        const task = Task(content);
        setTasks([...tasks, task]);
    } 

    useEffect( () => {
        console.log(tasks);
    }, [tasks]);

    return (
        <main>
            <div className="app">
                <h1>Hello world!</h1>
                <div className="tasks">
                    {
                        tasks.map(x => (
                            <TaskComponent key={x.id} task={x} />
                        ))
                    }
                </div>
                <InputButton add={addNewTask} />
            </div>
        </main>
    )
};

export default App;