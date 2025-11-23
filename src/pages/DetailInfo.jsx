import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const DetailInfo = () => {
  const { id } = useParams();
  const [comment, setComment] = useState(null);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/comments/${id}`)
      .then((res) => setComment(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!comment) return <h1 className="text-center mt-10">Loading...</h1>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-xl font-bold">From: {comment.user.username}</h1>
      <p className="mt-3 text-gray-700">{comment.body}</p>
      <p className="text-sm text-gray-500 mt-3">PostId: {comment.postId}</p>
    </div>
  );
};

export default DetailInfo;
