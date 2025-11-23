import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const Detail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        console.log("Detail:", res.data);
        setProduct(res.data);
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) {
    return <h1 className="text-center mt-10 text-2xl">Loading...</h1>;
  }

  return (
    <div className="p-10">
      <div className="max-w-3xl mx-auto border rounded-xl p-5 shadow-lg">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-70 rounded-xl mb-5"
        />

        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p className="text-gray-600 mt-2">{product.description}</p>

        <h2 className="text-xl font-semibold mt-4">
          Category: <span className="text-gray-700">{product.category}</span>
        </h2>

        <h2 className="text-xl font-semibold mt-2">
          Price: <span className="text-green-600">${product.price}</span>
        </h2>

        <h2 className="text-xl font-semibold mt-2">
          Rating: <span className="text-yellow-600">{product.rating}</span>
        </h2>

        <h2 className="text-xl font-semibold mt-2">
          Stock: <span className="text-gray-700">{product.stock}</span>
        </h2>

        <h2 className="text-xl font-semibold mt-2">
          Brand: <span className="text-gray-700">{product.brand}</span>
        </h2>
      </div>
    </div>
  );
};

export default Detail;
