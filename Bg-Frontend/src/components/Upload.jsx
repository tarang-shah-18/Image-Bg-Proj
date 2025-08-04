import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Upload = () => {
  const { removeBg, isUploading, uploadProgress } = useContext(AppContext);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      removeBg(file);
    }
  };

  return (
    <section className="w-full px-4 pt-10 pb-10 text-center bg-gradient-to-r from-white via-gray-100 to-gray-200">
      <h1 className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-10">
        See the magic. Try now!
      </h1>

      {/* Upload Progress Bar */}
      {isUploading && (
        <div className="max-w-md mx-auto mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              Uploading...
            </span>
            <span className="text-sm font-medium text-gray-700">
              {uploadProgress}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-gradient-to-r from-blue-600 to-fuchsia-500 h-2.5 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
        </div>
      )}

      <label
        htmlFor="upload"
        className={`inline-block px-10 py-4 bg-gradient-to-r from-blue-600 to-fuchsia-500 text-white rounded-full cursor-pointer hover:scale-105 transition duration-300 text-lg ${
          isUploading ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        {isUploading ? "Processing..." : "Upload Image"}
      </label>
      <input
        onChange={handleFileUpload}
        type="file"
        id="upload"
        accept="image/*"
        hidden
        disabled={isUploading}
      />
    </section>
  );
};

export default Upload;
