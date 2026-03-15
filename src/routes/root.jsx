import Navbar from "../Nav";
import "../index.css";
import bg from "../assets/home/background-home-tablet.jpg";
export default function root() {
  return (
    <section
      className="  
    bg-[url('../src/assets/home/background-home-mobile.jpg')]
     sm:bg-[url('../src/assets/home/background-home-tablet.jpg')] 
     md:bg-[url('../src/assets/home/background-home-desktop.jpg')]
      flex flex-col bg-cover bg-center  min-h-screen "
      //  style={{backgroundImage:`url(${bg})`}}
    >
      <Navbar />
      <section
        className="grid grid-cols-1  sm:grid-cols-2  md:grid-cols-2
       flex-1 justify-center items-center"
      >
        <div
          className="text-gray-500 
      text-green-700 sm:text-red-600   overflow-clip
       mx-3 px-3 sm:ps-3 sm:ms-6 flex flex-col gap-3
        uppercase "
        >
          <p className="text-lg sm:text-2xl">So, you want to travel to</p>
          <h1 className="text-white text-6xl sm:text-9xl">Space</h1>
          <p className="text-md sm:text-xl">
            Let’s face it; if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we’ll give you a truly out of this
            world experience!
          </p>
        </div>
        <div
          className="
       text-center
        "
        >
          {" "}
          <button
            className="bg-white 
           text-black  w-60  h-60 btn-circle  
            text-3xl"
          >
            Explore
          </button>
        </div>
      </section>
    </section>
  );
}
