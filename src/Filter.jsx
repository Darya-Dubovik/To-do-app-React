
export const Filter = ({ activeFilter, setActiveFilter }) => {
    const filters = ['All', 'Active', 'Done'];

    function changeFilter(event) {
        setActiveFilter(event.target.textContent)
    }

    return (
        <div className="btn-group">
            {filters.map((item) => (
                <button
                    key={item}
                    onClick={changeFilter} type="button" className={` btn ${item === activeFilter ? "btn-info" : "btn-outline-secondary"} `}>
                    {item}
                </button>
            ))}
        </div >
    )
}

