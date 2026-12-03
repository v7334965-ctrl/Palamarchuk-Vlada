function FilterButton(props) {
    return (
        <button
            type="button"
            aria-pressed={props.filter === props.name}
            onClick={() => props.setFilter(props.name)}
        >
            {props.name}
        </button>
    );
}

export default FilterButton;