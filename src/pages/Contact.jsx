import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Contact = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/users")
      .then((res) => setUsers(res.data.users))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Contact list</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {users.map((u) => (
          <Link
            to={`/contact/${u.id}`}
            key={u.id}
            className="border p-4 rounded hover:shadow flex gap-4 items-center"
          >
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
              {u.firstName[0]}
              {u.lastName[0]}
            </div>
            <div>
              <div className="font-semibold">
                {u.firstName} {u.lastName}
              </div>
              <div className="text-sm text-gray-600">{u.email}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Contact;
