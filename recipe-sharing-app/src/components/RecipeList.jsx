import { useRecipeStore } from "../store/useRecipeStore";
import { Link } from "react-router-dom";

const RecipeList = () => {
    const recipes = useRecipeStore(state => state.recipes);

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
                    {recipes.map(recipe => (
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