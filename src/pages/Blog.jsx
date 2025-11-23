import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AiOutlineLike, AiOutlineDislike } from "react-icons/ai";

const Blog = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/posts")
      .then((res) => setPosts(res.data.posts))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Blog posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((p) => (
          <Link
            to={`/blog/${p.id}`}
            key={p.id}
            className="border rounded-lg p-4 hover:shadow-lg transition-transform duration-300 hover:scale-105"
          >
            <h2 className="text-xl font-semibold mb-2">{p.title}</h2>
            <p className="text-sm text-gray-600 mb-3">
              {p.body.slice(0, 120)}...
            </p>

           
            <div className="flex gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <AiOutlineLike className="text-blue-500" /> {p.reactions.likes}
              </span>
              <span className="flex items-center gap-1">
                <AiOutlineDislike className="text-red-500" />{" "}
                {p.reactions.dislikes}
              </span>
            </div>

            
            {p.tags && p.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {p.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Blog;
