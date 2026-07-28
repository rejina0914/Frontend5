import { useNavigate } from "react-router-dom";

function Header({ showUser = true }) {
  const navigate = useNavigate();

  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  return (
    <header className="bg-cyan-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-6">

        <h1 className="text-3xl font-bold">
          Habit Tracker
        </h1>

        {showUser && username && (
          <div className="flex items-center gap-4">

            <span className="text-lg font-medium">
              Welcome, {username}
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded-lg font-medium"
            >
              Logout
            </button>

          </div>
        )}

      </div>
    </header>
  );
}

export default Header;