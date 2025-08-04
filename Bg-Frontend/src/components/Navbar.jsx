import assets from "../assets/assets.js";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center py-4 px-6 bg-black bg-opacity-30 shadow-md">
      <img
        onClick={() => navigate("/")}
        src={assets.logo}
        alt="logo"
        className="lg:w-48 w-32 cursor-pointer"
      />
      <div className="text-white font-medium">Background Remover</div>
    </div>
  );
};

export default Navbar;
