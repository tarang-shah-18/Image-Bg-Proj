import { useContext } from "react";
import { AppContext } from '../context/AppContext';

const Result = () => {
  const { image, resultImage } = useContext(AppContext);

  return (
    <div className="mx-4 my-6 lg:mx-44 min-h-[75vh]">
      <div className="bg-white rounded-lg px-8 py-6 drop-shadow-sm">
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
            <p className="font-semibold text-gray-600 mb-2">Background Removed</p>
            <div className="rounded-md border border-gray-300 relative bg-layer overflow-hidden">
              {resultImage ? (
                <img
                  src={resultImage}
                  alt="Result"
                  className="max-w-full h-auto mx-auto"
                />
              ) : (
                image && (
                  <div className="absolute right-1/2 bottom-1/2 transform translate-x-1/2 translate-y-1/2">
                    <div className="border-4 border-blue-600 rounded-full h-12 w-12 border-t-transparent animate-spin" />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Download Button */}
      {resultImage && (
        <div className="flex justify-center md:justify-end items-center gap-4 mt-6">
          <a
            href={resultImage}
            download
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
