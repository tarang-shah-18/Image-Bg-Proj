import assets from '../assets/assets.js';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center py-4 px-6 bg-black bg-opacity-30 shadow-md">
      <img
        onClick={() => navigate('/')}
        src={assets.logo}
        alt="logo"
        className="lg:w-48 w-32 cursor-pointer"
      />
      <div>
        <button
          onClick={() => navigate('/login')}
          className="bg-white text-gray-900 font-semibold px-5 py-2 rounded hover:bg-gray-300 transition duration-200"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Navbar;
