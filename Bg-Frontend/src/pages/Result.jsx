import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Result = () => {
  const { image, resultImage, isUploading, uploadProgress } =
    useContext(AppContext);

  return (
    <div className="mx-4 my-6 lg:mx-44 min-h-[75vh]">
      <div className="bg-white rounded-lg px-8 py-6 drop-shadow-sm">
        {/* Processing Progress Bar */}
        {isUploading && (
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">
                Processing image...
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

        {/* Image Display Section */}
        <div className="flex flex-col md:flex-row justify-center items-start gap-10">
          {/* Original Image */}
          <div className="flex flex-col w-full md:w-1/2 text-center">
            <p className="font-semibold text-gray-600 mb-2">Original</p>
            {image ? (
              <img
                className="rounded-md border max-w-full h-auto mx-auto"
                src={URL.createObjectURL(image)}
                alt="Original"
              />
            ) : (
              <p className="text-gray-400 italic">No image selected</p>
            )}
          </div>

          {/* Result Image */}
          <div className="flex flex-col w-full md:w-1/2 text-center">
            <p className="font-semibold text-gray-600 mb-2">
              Background Removed
            </p>
            <div className="rounded-md border border-gray-300 relative bg-layer overflow-hidden min-h-[200px] flex items-center justify-center">
              {resultImage ? (
                <img
                  src={resultImage}
                  alt="Result"
                  className="max-w-full h-auto mx-auto"
                />
              ) : image && isUploading ? (
                <div className="flex flex-col items-center">
                  <div className="border-4 border-blue-600 rounded-full h-12 w-12 border-t-transparent animate-spin mb-4" />
                  <p className="text-gray-500 text-sm">Processing...</p>
                </div>
              ) : image && !isUploading ? (
                <p className="text-gray-500 text-sm">Processing complete</p>
              ) : (
                <p className="text-gray-400 italic">
                  Processed image will appear here
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Download Button */}
      {resultImage && !isUploading && (
        <div className="flex justify-center md:justify-end items-center gap-4 mt-6">
          <a
            href={resultImage}
            download="background-removed.png"
            className="px-8 py-2.5 text-white text-sm bg-gradient-to-r from-blue-600 to-fuchsia-500 rounded-full hover:scale-105 transition-all duration-700"
          >
            Download Image
          </a>
        </div>
      )}
    </div>
  );
};

export default Result;
