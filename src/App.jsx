import { useEffect, useState } from "react";
import { AppHeader } from "./AppHeader";
import { ItemAddForm } from "./ItemAddForm";
import { ToDoList } from "./ToDoList";
import { TopPanel } from "./TopPanel";


export const App = () => {

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const [searchValue, setSearchValue] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <div className="todo-app">
      <AppHeader todos={todos} />
      <TopPanel
        todos={todos}
        setTodos={setTodos}
        searchValue={searchValue}
        setSearchValue={setSearchValue}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />
      <ToDoList
        todos={todos}
        setTodos={setTodos}
        searchValue={searchValue}
        activeFilter={activeFilter}
      />
      <ItemAddForm todos={todos} setTodos={setTodos} />
    </div>
  );
};
