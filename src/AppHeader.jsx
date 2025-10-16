export const AppHeader = ({ todos }) => {

    let doneTodos = 0;
    let activeTodos = 0;

    if (todos.length > 0) {
        todos.forEach((el) => {
            if (el.done === true) {
                doneTodos += 1;
            }
        });

        activeTodos = todos.length - doneTodos;
    }

    return (
        <div className="app-header d-flex">
            <h1>My Todo List</h1>
            <h2>{activeTodos} more to do, {doneTodos} done</h2>
        </div>
    )
}