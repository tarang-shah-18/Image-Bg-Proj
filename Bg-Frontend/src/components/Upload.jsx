import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Upload = () => {

  const { removeBg } = useContext(AppContext)

  return (
    <section className="w-full px-4 pt-10 pb-10 text-center bg-gradient-to-r from-white via-gray-100 to-gray-200">
      <h1 className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-10">
        See the magic. Try now!
      </h1>

      <label
        htmlFor="upload"
        className="inline-block px-10 py-4 bg-gradient-to-r from-blue-600 to-fuchsia-500 text-white rounded-full cursor-pointer hover:scale-105 transition duration-300 text-lg"
      >
        Upload Image
      </label>
      <input onChange={e => removeBg(e.target.files[0])} type="file" id="upload" accept="image/*" hidden />
    </section>
  );
};

export default Upload;
