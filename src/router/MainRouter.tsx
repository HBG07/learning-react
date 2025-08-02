import { Link, Route, Routes } from "react-router-dom";
import Main from "../pages/Main";
import About from "../pages/About";

function MainRouter() {
  return (
    <div>
      <nav>
        <Link className="bg-emerald-300 rounded shadow p-1 m-1 hover:bg-emerald-500 hover:text-white transition-colors" type="button" to={"/"}>Main</Link>
        <Link className="bg-emerald-300 rounded shadow p-1 m-1 hover:bg-emerald-500 hover:text-white transition-colors" type="button" to={"/about"}>About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}
export default MainRouter;
