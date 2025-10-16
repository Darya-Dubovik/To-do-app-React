import { ListItem } from "./ListItem";

export const ToDoList = ({ todos, setTodos, searchValue, activeFilter }) => {
  function changeImportantHandler(id) {
    const newTodos = [...todos];
    newTodos.forEach((el) => {
      if (el.id === id) {
        el.important = !el.important;
      }
    });
    setTodos(newTodos);
  }

  function changeDoneHandler(id) {
    const newTodos = [...todos];
    newTodos.forEach((el) => {
      if (el.id === id) {
        el.done = !el.done;
      }
    });
    setTodos(newTodos);
  }

  const filteredTodos = todos.filter((todo) => {
    if (activeFilter === "Active") {
      return !todo.done;
    }

    if (activeFilter === "Done") {
      return todo.done;
    }

    return true;
  });

  const searchedTodos = filteredTodos.filter((el) => {
    if (
      el.task.toLowerCase().trim().includes(searchValue.toLowerCase().trim())
    ) {
      return el;
    }
  });

  return (
    <>
      <ul className="list-group todo-list">
        {searchedTodos.length > 0 ? (
          searchedTodos.map((item) => (
            <ListItem
              key={item.id}
              id={item.id}
              onChangeDone={changeDoneHandler}
              onChangeImportant={changeImportantHandler}
              task={item.task}
              done={item.done}
              important={item.important}
              todos={todos}
              setTodos={setTodos}
            />
          ))
        ) : (
          <h2>Todo List is empty</h2>
        )}
      </ul>
    </>
  );
};
