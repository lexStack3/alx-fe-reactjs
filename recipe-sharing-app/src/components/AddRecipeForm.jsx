import { useState } from "react";
import { useRecipeStore } from "../store/useRecipeStore";
import { useNavigate } from "react-router-dom";

const AddRecipeForm = () => {
    const addRecipe = useRecipeStore(state => state.addRecipe);
    const navigator = useNavigate()
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        addRecipe({ id: crypto.randomUUID(), title, description });
        setTitle("");
        setDescription("");
        navigator("/")
    };

    return (
        <div className="container">
            <form className="form-container" onSubmit={handleSubmit}>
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
                <button type="submit">Add Recipe</button>
            </form>
        </div>
    );
};

export default AddRecipeForm;