import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import HabitPage from "./pages/HabitPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/habits" element={
          <ProtectedRoute>
            <HabitPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;