import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";

import React from 'react'
import RecipeList from './components/RecipeList'
import AddRecipeForm from './components/AddRecipeForm'
import RecipeDetails from "./components/RecipeDetails";
import Navbar from "./components/Navbar";
import EditRecipeForm from "./components/EditRecipeForm";

function App() {
  return (
    <BrowserRouter>
      <Header>
        <Navbar />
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