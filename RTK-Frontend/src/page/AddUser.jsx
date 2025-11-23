import React, { useState } from "react";
import { useCreateUserMutation } from "../server/apis";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const [createUser] = useCreateUserMutation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    last: "",
    age: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      await createUser(formData).unwrap();
      alert("User added!");
      navigate("/users")
    } catch (error) {
      console.log(error);
      alert("Failed to add user");
    }
  };

  return (
    <div>
      <h1>Add User</h1>

      <form onSubmit={submit}>
        <input type="text" name="name" onChange={handleInput} placeholder="Name" />
        <input type="text" name="last" onChange={handleInput} placeholder="Last Name" />
        <input type="number" name="age" onChange={handleInput} placeholder="Age" />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
