import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const About = () => {
  const [shodiyor, salomShodiyor] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/recipes")
      .then((nimadir) => {
        console.log("Keldi:", nimadir.data.recipes);
        salomShodiyor(nimadir.data.recipes);
      })
      .catch((nima) => console.log(nima, "Xatolik"));
  }, []);

  return (
    <div>
      <main className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 m-10">
        {shodiyor.map((ozim) => {
          return (
            <Link to={`/recipe/${ozim.id}`} key={ozim.id}>
              <div className="border border-[#c0bebe] rounded-[20px_0_20px_0] p-3 shadow transition-transform duration-500 ease-in-out hover:scale-105">
                <img
                  className="w-full rounded-[20px_0_20px_0]"
                  src={ozim.image}
                  alt="img"
                />
                <h2 className="text-xl font-semibold text-violet-600">
                  {ozim.name}
                </h2>
                <h1 className="text-lg font-semibold text-green-700">
                  {ozim.cuisine}
                </h1>
                <p className="text-sm font-semibold text-yellow-600">
                  {ozim.tags}
                </p>
              </div>
            </Link>
          );
        })}
      </main>
    </div>
  );
};

export default About;
