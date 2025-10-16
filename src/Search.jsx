
export const Search = ({ searchValue, setSearchValue }) => {
    return (
        <input
            type="text"
            placeholder="Type to search"
            className="form-control search-input"
            value={searchValue}
            onInput={(event) => setSearchValue(event.target.value)}
        />
    )
}