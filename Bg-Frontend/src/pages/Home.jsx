import BigSlide from "../components/BigSlide";
import Header from "../components/Header";
import Steps from "../components/Steps";
import Testimonial from "../components/Testimonial";
import Upload from "../components/Upload";

const Home = () => {
  return (
    
    <div className="text-center mt-20">
      <Header />
      <Steps />
      <BigSlide />
      <Testimonial />
      <Upload />
      
    </div>
  );
};

export default Home;
