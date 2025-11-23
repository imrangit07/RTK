import { useState } from "react";
import {
  useGetUserQuery,
  useDeleteUserMutation,
  useUpdateUserMutation,
} from "../server/apis";

export default function UserList() {
  const { data, isLoading, isError, error, refetch } = useGetUserQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const [deleteUser] = useDeleteUserMutation();
  const [updateUser] = useUpdateUserMutation();

  const [editingUser, setEditingUser] = useState(null);   // selected user for edit
  const [formData, setFormData] = useState({ name: "", last: "", age: "" });

  const [deletingId, setDeletingId] = useState(null);

  if (isLoading) return <h2>Loading...</h2>;
  if (isError) return <h2>Error: {error?.error}</h2>;

  const handleDelete = async (id) => {
    setDeletingId(id);
    await deleteUser(id);
    refetch();
    setDeletingId(null);
  };

  const handleEdit = (user) => {
    setEditingUser(user._id);
    setFormData({ name: user.name, last: user.last, age: user.age });
  };

  const handleUpdate = async () => {
    await updateUser({ id: editingUser, updatedData: formData });
    refetch();
    setEditingUser(null);
  };

  return (
    <div>
      <h1>User List</h1>

      {data?.data?.map((user) => (
        <div key={user._id} style={{ marginBottom: "20px" }}>
          {editingUser === user._id ? (
            <>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                type="text"
                value={formData.last}
                onChange={(e) => setFormData({ ...formData, last: e.target.value })}
              />
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              />
              <button onClick={handleUpdate} style={{ background: "green", color: "white" }}>
                Update
              </button>
              <button onClick={() => setEditingUser(null)}>Cancel</button>
            </>
          ) : (
            <>
              <h3>{user.name} {user.last}</h3>
              <p>Age: {user.age}</p>

              <button
                onClick={() => handleEdit(user)}
                style={{ background: "blue", color: "white", marginRight: "5px" }}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(user._id)}
                style={{ background: "red", color: "white" }}
              >
                {deletingId === user._id ? "Deleting..." : "Delete"}
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
