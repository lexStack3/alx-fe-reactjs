import { useRecipeStore } from "../store/useRecipeStore";

const SearchBar = () => {
    const setSearchTerm = useRecipeStore(state => state.setSearchTerm);

    return (
        <input
            className="search-bar"
            type="text"
            placeholder="CTRL + K to Search recipes..."
            onChange={(e) => setSearchTerm(e.target.value)}
        />
    )
}

export default SearchBar;