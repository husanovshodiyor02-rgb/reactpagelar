import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AiOutlineLike, AiOutlineDislike } from "react-icons/ai";

const DetailBlog = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/posts/${id}`)
      .then((res) => setPost(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!post) return <h1 className="text-center mt-10">Loading...</h1>;

  return (
    <div className="p-6 max-w-3xl mx-auto border rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-700 mb-6">{post.body}</p>

     
      <div className="flex gap-6 text-sm text-gray-600 mb-4">
        <span className="flex items-center gap-1">
          <AiOutlineLike className="text-blue-500" /> {post.reactions.likes}
        </span>
        <span className="flex items-center gap-1">
          <AiOutlineDislike className="text-red-500" />{" "}
          {post.reactions.dislikes}
        </span>
      </div>

     
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default DetailBlog;
