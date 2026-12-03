import { useState, useRef, useEffect } from 'react';

function Todo(props) {
    const [isEditing, setEditing] = useState(false);
    const [newName, setNewName] = useState(props.name);
const editFieldRef = useRef(null);
const editButtonRef = useRef(null);
const wasEditing = useRef(false);

useEffect(() => {
    if (isEditing) {
        editFieldRef.current.focus();
    } else if (wasEditing.current) {
        editButtonRef.current.focus();
    }

    wasEditing.current = isEditing;
}, [isEditing]);

    function handleSubmit(event) {
        event.preventDefault();

        if (newName.trim() === "") {
            return;
        }

        props.editTask(props.id, newName.trim());
        setEditing(false);
    }

    if (isEditing) {
        return (
            <li>
                <form onSubmit={handleSubmit}>
                    <label htmlFor={props.id + "-edit"}>
                        Новое название задачи
                    </label>

                    <input
    type="text"
    id={props.id + "-edit"}
    value={newName}
    onChange={event => setNewName(event.target.value)}
    ref={editFieldRef}
    required
/>

                    <button type="submit">Сохранить</button>

                    <button
    type="button"
    aria-label={"Удалить задачу " + props.name}
    onClick={() => props.deleteTask(props.id)}
>
    Удалить
</button>
                </form>
            </li>
        );
    }

    return (
        <li>
            <input
                type="checkbox"
                id={props.id}
                checked={props.completed}
                onChange={() => props.toggleTaskCompleted(props.id)}
            />

            <label htmlFor={props.id}>
                {props.name}
            </label>

         <button
    type="button"
    ref={editButtonRef}
    aria-label={"Редактировать задачу " + props.name}
    onClick={() => {
        setNewName(props.name);
        setEditing(true);
    }}
>
    Редактировать
</button>
            <button
                type="button"
                onClick={() => props.deleteTask(props.id)}
            >
                Удалить
            </button>
        </li>
    );
}

export default Todo;
