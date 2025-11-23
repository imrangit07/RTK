import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AddUser from "./page/AddUser";
import UserList from "./page/UserList";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: "flex", gap: "20px" }}>
        <Link to="/">Add User</Link>
        <Link to="/users">User List</Link>
      </nav>

      <Routes>
        <Route path="/" element={<AddUser />} />
        <Route path="/users" element={<UserList />} />
      </Routes>
    </BrowserRouter>
  );
}
