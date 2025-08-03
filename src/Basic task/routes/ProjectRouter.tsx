import { Route, Routes } from "react-router-dom";
import Main from "../pages/Main";
import TaskFetch from "../components/TaskFetch";

function ProjectRouter() {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/tasks" element={<TaskFetch />} />
    </Routes>
  );
}

export default ProjectRouter;
