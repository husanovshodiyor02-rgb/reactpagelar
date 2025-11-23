import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Info = () => {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/comments")
      .then((res) => setComments(res.data.comments))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Info / Comments</h1>
      <div className="space-y-3">
        {comments.map((c) => (
          <Link
            to={`/info/${c.id}`}
            key={c.id}
            className="block border p-3 rounded hover:bg-gray-50"
          >
            <div className="font-semibold">{c.user.username}</div>
            <div className="text-sm text-gray-600">
              {c.body.slice(0, 100)}...
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Info;
