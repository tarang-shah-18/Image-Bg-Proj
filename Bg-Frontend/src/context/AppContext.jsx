import { createContext, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  // App-level states
  const [image, setImage] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [utoken, setuToken] = useState(Cookies.get("token") || null);
  const [userData, setUserData] = useState(null);

  const backendUrl = "http://localhost:4000";

  // Register function
  const handleRegister = async (username, email, password) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/register`,
        { username, email, password },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (data.success) {
        Cookies.set("token", data.token, { expires: 7 });
        setuToken(data.token);
        setUserData(data.user);
        toast.success(data.message);
        navigate("/");
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || error.message || "An unexpected error occurred";
      toast.error(errorMessage);
    }
  };

  // Login function
  const Login = async (email, password) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/login`,
        { email, password },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (data.success) {
        Cookies.set("token", data.token, { expires: 7 });
        setuToken(data.token);
        setUserData(data.user);
        toast.success(data.message);
        navigate("/");
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || error.message || "An unexpected error occurred";
      toast.error(errorMessage);
    }
  };

  // Background Removal function
  const removeBg = async (image) => {
  try {
    setImage(image);
    setResultImage(null);
    navigate("/result");

    const formData = new FormData();
    formData.append("image_file", image);

    const token = Cookies.get("token");
    console.log("Token:", token); // 🔍 Debug

    if (!token) {
      toast.error("User not authenticated.");
      return;
    }

    const { data } = await axios.post(`${backendUrl}/api/images/remove-bg`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      }
    });

    if (data.success) {
      setResultImage(data.resultImage);
    } else {
      toast.error(data.message || "Failed to remove background.");
    }

  } catch (error) {
    console.error(error);
    const errorMessage = error.response?.data?.message || error.message || "Something went wrong.";
    toast.error(errorMessage);
  }
};


  // Context value
  const value = {
    backendUrl,
    handleRegister,
    Login,
    removeBg,
    utoken,
    setuToken,
    userData,
    setUserData,
    image,
    setImage,
    resultImage,
    setResultImage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
