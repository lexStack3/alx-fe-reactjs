import { useRecipeStore } from "../store/useRecipeStore";
import { useNavigate } from "react-router-dom";

const DeleteRecipeButton = ({ recipe }) => {
    const navigator = useNavigate()
    const deleteRecipe = useRecipeStore(state => state.deleteRecipe);

    return <button className="container-buttons del-btn" onClick={() => { deleteRecipe(recipe.id); navigator("/") }}>Delete</button>
}

export default DeleteRecipeButton;