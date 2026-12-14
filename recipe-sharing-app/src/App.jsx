import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";

import { useEffect } from 'react'
import RecipeList from './components/RecipeList'
import AddRecipeForm from './components/AddRecipeForm'
import RecipeDetails from "./components/RecipeDetails";
import Navbar from "./components/Navbar";
import EditRecipeForm from "./components/EditRecipeForm";

import SearchBar from "./components/SearchBar";

function App() {

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        document.querySelector(".search-bar").focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <BrowserRouter>
      <Header>
        <Navbar />
        <SearchBar />
      </Header>
      <MainContent>
        <Routes>
          <Route path="/" element={<RecipeList />} />
          <Route path="/create-recipe" element={<AddRecipeForm />} />
          <Route path="/recipes/:id" element={<RecipeDetails />} />
          <Route path="/edit-recipe/:id" element={<EditRecipeForm />} />
        </Routes>
      </MainContent>
      <Footer />
    </BrowserRouter>
  )
}

export default App