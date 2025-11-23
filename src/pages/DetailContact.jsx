import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const DetailContact = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/users/${id}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!user) return <h1 className="text-center mt-10">Loading...</h1>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold">
        {user.firstName} {user.lastName}
      </h1>
      <p className="text-gray-700 mt-2">Email: {user.email}</p>
      <p className="text-gray-700">Phone: {user.phone}</p>
      <p className="text-gray-700">Company: {user.company?.name}</p>
      <p className="text-gray-700">
        Address: {user.address?.address}, {user.address?.city}
      </p>
    </div>
  );
};

export default DetailContact;
