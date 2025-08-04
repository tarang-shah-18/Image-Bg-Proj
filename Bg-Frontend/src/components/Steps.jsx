import assets from "../assets/assets.js";

const Steps = () => {
  return (
    <div className="mx-4 lg:mx-44 py-16">
      <h1 className="text-2xl md:text-3xl font-semibold text-center pb-1 lg:text-4xl mt-4 bg-gradient-to-r from-black to-black-400 bg-clip-text text-transparent">
        Steps to remove background <br /> from images
      </h1>

      <div className="flex flex-col lg:flex-row flex-wrap justify-center gap-6 mt-12">
        {/* Step 1 */}
        <div className="flex items-start gap-4 bg-white border p-5 rounded-lg max-w-sm hover:scale-105 transition-all duration-500">
          <img className="w-8 h-8" src={assets.upload_icon} alt="Upload icon" />
          <div>
            <p className="text-lg font-semibold">Upload Image</p>
            <p className="text-sm text-black mt-1">
              Select the image you want to edit. Our tool supports various formats like JPG, PNG and more, ensuring a seamless experience.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex items-start gap-4 bg-white border p-5 rounded-lg max-w-sm hover:scale-105 transition-all duration-500">
          <img className="w-8 h-8" src={assets.remove_bg_icon} alt="Remove icon" />
          <div>
            <p className="text-lg font-semibold">Remove background</p>
            <p className="text-sm text-black mt-1">
              With a single click, our intelligent algorithm removes the background for a clean, professional image.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex items-start gap-4 bg-white border p-5 rounded-lg max-w-sm hover:scale-105 transition-all duration-500">
          <img className="w-8 h-8" src={assets.download_icon} alt="Download icon" />
          <div>
            <p className="text-lg font-semibold">Download Image</p>
            <p className="text-sm text-black mt-1">
              Once satisfied, download the high-res image for use in presentations, designs, or social media.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-14 text-center">
        <p className="text-base text-black">
          Experience the fastest and most accurate background removal tool — simplifying your workflow and saving time!
        </p>
      </div>
    </div>
  );
};

export default Steps;
