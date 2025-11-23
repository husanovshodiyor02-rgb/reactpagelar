import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/recipes/${id}`)
      .then((res) => setRecipe(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!recipe) {
    return <h1 className="text-center mt-10">Loading...</h1>;
  }

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <img
        src={recipe.image}
        alt={recipe.name}
        className="w-70 rounded-xl mb-5"
      />

      <h1 className="text-3xl font-bold">{recipe.name}</h1>
      <p className="text-gray-700 mt-2">{recipe.cuisine}</p>

      <h2 className="text-xl font-semibold mt-4">Ingredients:</h2>
      <ul className="list-disc ml-5 text-gray-800">
        {recipe.ingredients.map((ing, i) => (
          <li key={i}>{ing}</li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold mt-4">Instructions:</h2>
      <p className="mt-2 text-gray-700">{recipe.instructions}</p>
    </div>
  );
};

export default RecipeDetail;
