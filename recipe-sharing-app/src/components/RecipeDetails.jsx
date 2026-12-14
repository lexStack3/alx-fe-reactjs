import { useRecipeStore } from "../store/useRecipeStore";
import EditRecipeForm from "./EditRecipeForm";
import DeleteRecipeButton from "./DeleteRecipeButton";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const RecipeDetails = () => {
    const { id } = useParams()
    const recipe = useRecipeStore(state => state.recipes.find(recipe => recipe.id === id))

    if (!recipe) return <p>Recipe not found!</p>

    return (
        <div className="container">
            <div className="card-style">
                <h1>{recipe.title}</h1>
                <p>{recipe.description}</p>
            </div>
            <div className="controllers-container">
                <DeleteRecipeButton recipe={recipe} />
                <Link className="container-buttons update-btn" to={`/edit-recipe/${recipe.id}`}>Update Recipe</Link>
            </div>

        </div>
    )
}


export default RecipeDetails;