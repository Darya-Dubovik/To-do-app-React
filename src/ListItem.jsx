export const ListItem = ({ id, task, done, important, onChangeImportant, onChangeDone, todos, setTodos }) => {

    function DeleteItem(id) {
        const newTodos = [...todos];
        newTodos.forEach((el, ind) => {
            if (el.id === id) {
                newTodos.splice(ind, 1);
            }
        })
        setTodos(newTodos);
    }

    return (
        <li className="list-group-item">
            <span className={`todo-list-item ${important ? "important" : ""} ${done ? "done" : ""}`}>
                <span className="todo-list-item-label"
                    onClick={() => onChangeDone(id)}>
                    {task}
                    {done}
                    {important}
                </span>
                <button
                    type="button"
                    className={`btn ${important ? 'btn-success' : 'btn-outline-success'} btn-sm float-end`}
                    onClick={() => {
                        onChangeImportant(id)
                    }}
                >

                    <i className="fa fa-exclamation"></i></button>
                <button
                    type="button"
                    className="btn btn-outline-danger btn-sm float-end"
                    onClick={() => DeleteItem(id)}>

                    <i className="fa fa-trash"></i></button>
            </span>
        </li >
    )
}
