import { useContext } from "react";
import newImage from "../assets/new3.png";
import { AppContext } from '../context/AppContext';

const Header = () => {

  const {removeBg} = useContext(AppContext)

  return (
    <div className="flex items-center justify-between max-sm:flex-col-reverse gap-x-16 gap-y-10 px-4 mb-14 mt-10 lg:px-44 sm:mt-20">
      
      {/* Left Side */}
      <div className="flex-1 text-left max-w-xl">
        <h1 className="text-4xl xl:text-5xl font-bold text-black leading-tight">
          Remove the
          <br className="max-md:hidden" />
          <span className="bg-gradient-to-r font-rubik from-blue-600 to-fuchsia-300 bg-clip-text text-transparent">
            Background
          </span>{' '}
          from <br className="max-md:hidden" />
          Images
        </h1>
        <p className="my-6 text-[15px] text-black">
          Transform your images effortlessly! With Tarang's Background Remover,
          you can easily remove backgrounds from your images in just a few
          clicks, enhancing your creativity and productivity.
          <br className="max-sm:hidden" />
          Whether for social media, professional projects, or personal use, our
          tool is designed to make background removal quick and hassle-free.
        </p>
        <div>
          <input onChange={e => removeBg(e.target.files[0])} type="file" id="upload1" accept="image/*" hidden />
          <label className="inline-flex gap-3 px-8 md:px-6 py-2.5 rounded-full cursor-pointer bg-gradient-to-r from-blue-600 to-fuchsia-500 m-auto hover:scale-105 transition-all duration-700 text-white" htmlFor="upload1">
            <span>Upload Image</span>
          </label>
        </div>
      </div>

      {/* Right Side (Shifted Image) */}
      <div className="flex-1 flex justify-end relative">
        <img
          src={newImage}
          alt="Header Illustration"
          className="rounded-3xl w-full max-w-xl lg:max-w-2xl transform translate-x-4 -translate-y-4"
      />

    </div>
  </div>
);
};

export default Header;
