import assets from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-white text-black py-6 px-4 mt-auto text-sm flex justify-between items-center flex-wrap">
      <div className="flex items-center gap-2">
        <img src={assets.logo_icon} alt="Logo" className="w-6 h-6" />
        <p className="font-semibold text-black">bg.removal</p>
      </div>
      <p className="text-gray-600 text-sm">All Rights Reserved © 2025 || TARANG.com</p>
    </footer>
  );
};

export default Footer;
