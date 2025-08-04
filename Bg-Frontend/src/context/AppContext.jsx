import { createContext, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  // App-level states
  const [image, setImage] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const backendUrl = "http://localhost:4000";

  // Background Removal function
  const removeBg = async (imageFile) => {
    try {
      setImage(imageFile);
      setResultImage(null);
      setIsUploading(true);
      setUploadProgress(0);
      navigate("/result");

      const formData = new FormData();
      formData.append("image_file", imageFile);

      const { data } = await axios.post(
        `${backendUrl}/api/images/remove-bg`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          onUploadProgress: (progressEvent) => {
            const progress = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(progress);
          },
        }
      );

      if (data.success) {
        setResultImage(data.resultImage);
        toast.success(data.message || "Background removed successfully!");
      } else {
        toast.error(data.message || "Failed to remove background.");
      }
    } catch (error) {
      console.error(error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong.";
      toast.error(errorMessage);
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  // Context value
  const value = {
    backendUrl,
    removeBg,
    image,
    setImage,
    resultImage,
    setResultImage,
    uploadProgress,
    isUploading,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
