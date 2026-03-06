import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import InstructorDetailPage from "./pages/InstructorDetailPage";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/instructor/:id" element={<InstructorDetailPage />} />
      </Routes>
    </div>
  );
};

export default App;