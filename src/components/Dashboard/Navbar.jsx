import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const Navbar = () => {
  const { logout, user } = useContext(AuthContext);

  return (
    <div>
      <div className="flex items-center bg-slate-500 p-5 text-3xl font-semibold justify-between">
        <div>Task Manager</div>
        <div className="gap-8 flex font-normal text-2xl">
          {user ? (
            <button
              className="border text-lg py-1 bg-red-500 hover:bg-red-600 px-5 rounded-lg border-none "
              onClick={logout}
            >
              Logout
            </button>
          ) : (
            <div className="flex gap-4">
              <Link
                className="border text-lg py-1 text-slate-200 hover:text-white hover:underline transition duration-200   px-5 border-none "
                to="/signup"
              >
                Signup
              </Link>
              <Link
                className="border text-lg py-1 text-slate-200 hover:text-white hover:underline transition duration-200 px-5 border-none  "
                to="/login"
              >
                Login
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
