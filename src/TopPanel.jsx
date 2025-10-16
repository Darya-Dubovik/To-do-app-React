import { Filter } from "./Filter";
import { Search } from "./Search";

export const TopPanel = ({ todos, setTodos, searchValue, setSearchValue, activeFilter, setActiveFilter }) => {
    return (
        <div className="top-panel d-flex">
            <Search todos={todos} setTodos={setTodos} searchValue={searchValue} setSearchValue={setSearchValue} />
            <Filter todos={todos} activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
        </div>
    )
};