import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";

const Home = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    if (user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/user");
    }
  }, [user, navigate]);

  return null;
};

export default Home;
