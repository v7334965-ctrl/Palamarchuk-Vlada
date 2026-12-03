import { useState, useRef } from 'react';
import './App.css';
import Form from './components/Form';
import Todo from './components/Todo';
import FilterButton from './components/FilterButton';

const initialTasks = [
    { id: "todo-1", name: "Сделать лабораторную", completed: false },
    { id: "todo-2", name: "Подготовиться к зачёту", completed: false },
    { id: "todo-3", name: "Прочитать лекцию", completed: true }
];

function App() {
    const [tasks, setTasks] = useState(initialTasks);
	const [filter, setFilter] = useState("Все");
	const headingRef = useRef(null);

    function addTask(name) {
        const newTask = {
            id: crypto.randomUUID(),
            name: name,
            completed: false
        };

        setTasks([...tasks, newTask]);
    }
function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
    headingRef.current.focus();
}
function toggleTaskCompleted(id) {
    setTasks(tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }

        return task;
    }));
}
function editTask(id, newName) {
    setTasks(tasks.map(task => {
        if (task.id === id) {
            return { ...task, name: newName };
        }

        return task;
    }));
}
   const filteredTasks = tasks.filter(task => {
    if (filter === "Активные") {
        return !task.completed;
    }

    if (filter === "Выполненные") {
        return task.completed;
    }

    return true;
});

const taskList = filteredTasks.map(task => (
    <Todo
        id={task.id}
        name={task.name}
        completed={task.completed}
        key={task.id}
        deleteTask={deleteTask}
        toggleTaskCompleted={toggleTaskCompleted}
        editTask={editTask}
    />
));

    return (
        <main>
            <h1>Список задач</h1>

            <Form addTask={addTask} />

         <div>
    <FilterButton
        name="Все"
        filter={filter}
        setFilter={setFilter}
    />

    <FilterButton
        name="Активные"
        filter={filter}
        setFilter={setFilter}
    />

    <FilterButton
        name="Выполненные"
        filter={filter}
        setFilter={setFilter}
    />
</div>

            <h2
    id="list-heading"
    aria-live="polite"
    tabIndex={-1}
    ref={headingRef}
>
    Список задач ({filteredTasks.length})
</h2>

<ul aria-labelledby="list-heading">
    {taskList}
</ul>
        </main>
    );
}

export default App;