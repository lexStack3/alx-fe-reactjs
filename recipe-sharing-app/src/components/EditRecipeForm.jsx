import { useRecipeStore } from "../store/useRecipeStore";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

const EditRecipeForm = () => {
    const { id } = useParams();
    const recipe = useRecipeStore(state => state.recipes.find(recipe => recipe.id === id))
    const [title, setTitle] = useState(recipe.title);
    const [description, setDescription] = useState(recipe.description);
    const updateRecipe = useRecipeStore(state => state.updateRecipe);
    const navigator = useNavigate()

    const handleUpdate = (id, recipe) => {
        updateRecipe(id, recipe);
        navigator("/")
    }

    return (
        <div className="container">
            <form className="form-container" onSubmit={() => handleUpdate(recipe.id, { title, description })}>
                <input
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="Title"
                />
                <textarea
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    placeholder="Description"
                />
                <button type="submit">Update</button>
            </form>
        </div>
    )
}

export default EditRecipeForm;