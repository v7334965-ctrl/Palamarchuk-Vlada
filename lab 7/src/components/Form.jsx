import { useState } from 'react';

function Form(props) {
    const [name, setName] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (name.trim() === "") {
            return;
        }

        props.addTask(name.trim());
        setName("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="task">Новая задача</label>

            <input
                type="text"
                id="task"
                value={name}
                onChange={event => setName(event.target.value)}
                required
            />

            <button type="submit">Добавить</button>
        </form>
    );
}

export default Form;