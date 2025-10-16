import { useState } from "react"

export const ItemAddForm = ({ todos, setTodos }) => {
    const [value, setValue] = useState("")
    const addItemHandler = (event) => {
        event.preventDefault();
        let id;
        if (todos.length == 0) {
            id = 1;
        } else {
            id = todos[todos.length - 1].id + 1;
        }

        const newTodo = { id: id, task: value, done: false, important: false }
        const newTodos = [...todos];
        newTodos.push(newTodo);
        setTodos(newTodos);
        setValue("");
    };

    return (
        <form className="item-add-form d-flex">
            <input
                type="text"
                className="form-control"
                placeholder="What needs to be done"
                value={value}
                onInput={(event) => setValue(event.target.value)}
            />
            <button onClick={addItemHandler} className="btn btn-outline-secondary col-3">Add Item</button>
        </form>
    )
}