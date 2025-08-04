import { testimonialsData } from "../assets/assets";

const Testimonial = () => {
  return (
    <div className="py-10 px-4 bg-white">
      <h1 className="text-center text-2xl md:text-3xl lg:text-5xl font-semibold bg-gradient-to-r from-blue-900 to-red-400 bg-clip-text text-transparent mb-10">
        Customer Testimonials
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {testimonialsData.map((item, index) => (
          <div
            key={index}
            className="bg-gray-100 rounded-xl p-6 drop-shadow-md hover:scale-105 transition-transform duration-500"
          >
            <p className="text-3xl text-gray-700 mb-4">❞</p>
            <p className="text-gray-800 text-[15px] leading-relaxed mb-6">
              {item.text}
            </p>

            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.author}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <p className="text-black font-semibold text-sm">{item.author}</p>
                <p className="text-gray-600 text-xs">{item.jobTitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
