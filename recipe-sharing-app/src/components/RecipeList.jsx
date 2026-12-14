import { useRecipeStore } from "../store/useRecipeStore";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const RecipeList = () => {
    const recipes = useRecipeStore(state => state.recipes);
    const searchTerm = useRecipeStore(state => state.searchTerm);
    const setFilteredRecipes = useRecipeStore(state => state.setFilteredRecipes)
    const filteredRecipes = useRecipeStore(state => state.filteredRecipes);

    useEffect(() => {
        setFilteredRecipes();
    }, [searchTerm, recipes, setFilteredRecipes])

    return (
        <div className="list-container">
            <table>
                <caption>LIST OF RECIPES</caption>
                <colgroup>
                    <col style={{ width: "10%" }} />
                    <col style={{ width: "30%" }} />
                </colgroup>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredRecipes.map(recipe => (
                        <tr key={recipe.id}>
                            <td><Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link></td>
                            <td>{recipe.description}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Link className="create-btn" to={`/create-recipe`}>Create New Recipe</Link>
        </div>
    );
};

export default RecipeList;