import { Link } from "react-router-dom";
import ProjectRouter from "../routes/ProjectRouter";

function MainLayout() {
  return (
    <div className="m-1 p-1">
      <nav className="my-1">
        <Link className="bg-blue-200 shadow rounded m-1 p-1" to={"/"}>
          Main
        </Link>
        <Link className="bg-blue-200 shadow rounded m-1 p-1" to={"/tasks"}>
          Tasks
        </Link>
      </nav>
      <ProjectRouter />
    </div>
  );
}

export default MainLayout;
