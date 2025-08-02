import { Link, Route, Routes } from "react-router-dom";
import Main from "../pages/Main";
import Users from "../pages/Users";
import Contact from "../pages/Contact";
import Thanks from "../pages/Thanks";

function TaskRouter() {
  return (
    <div>
      <nav>
        <Link className="bg-amber-300 rounded m-1 p-1" to={"/"}>
          Main
        </Link>
        <Link className="bg-amber-300 rounded m-1 p-1" to={"/users"}>
          Users
        </Link>
        <Link className="bg-amber-300 rounded m-1 p-1" to={"/contact"}>
          Contact
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/users" element={<Users />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/thanks" element={<Thanks />} />
      </Routes>
    </div>
  );
}

export default TaskRouter;
