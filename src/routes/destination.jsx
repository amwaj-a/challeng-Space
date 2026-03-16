import Nav from "../Nav";
import bg from "../assets/destination/background-destination-desktop.jpg";
import moon from "../assets/destination/image-moon.webp";
import Titan from "../assets/destination/image-titan.webp";
import Europa from "../assets/destination/image-europa.webp";
import Mars from "../assets/destination/image-mars.webp";
import { useState } from "react";
export default function destinatoin(params) {
  const data1 = [
    {
      name: "Moon",
      img: moon,
      details: {
        text: (
          <p>
            See our planet as you’ve never seen it before. A perfect relaxing
            trip away to help regain perspective and come back refreshed. While
            you’re there, take in some history by visiting the Luna 2 and Apollo
            11 landing sites.
          </p>
        ),

        distance: "384,400 km",

        time: "3 days",
      },
    },
    {
      name: "Mars",
      img: Mars,
      details: {
        text: (
          <p className="">
            Don’t forget to pack your hiking boots. You’ll need them to tackle
            Olympus Mons, the tallest planetary mountain in our solar system.
            It’s two and a half times the size of Everest!
          </p>
        ),

        distance: "225 mil. km",

        time: "9 months",
      },
    },
    {
      name: "Europa",
      img: Europa,
      details: {
        text: (
          <p className="">
            The smallest of the four Galilean moons orbiting Jupiter, Europa is
            a winter lover’s dream. With an icy surface, it’s perfect for a bit
            of ice skating, curling, hockey, or simple relaxation in your snug
            wintery cabin.
          </p>
        ),

        distance: "628 mil. km",

        time: "3 years",
      },
    },
    {
      name: "Titan",
      img: Titan,
      details: {
        text: (
          <p className="">
            The only moon known to have a dense atmosphere other than Earth,
            Titan is a home away from home (just a few hundred degrees colder!).
            As a bonus, you get striking views of the Rings of Saturn.
          </p>
        ),

        distance: " 1.6 bil. km",

        time: " 7 years",
      },
    },
  ];
  const [index, setindex] = useState(0);
  function active(params) {
    return <p> hi {params}</p>
  }
  return (
    <section
      className="min-h-screen  bg-cover flex flex-col
    bg-center bg-no-repeat
    "
      style={{ backgroundImage: `url(${bg})` }}
    >
      <Nav />
      <br />
          <h2 className="m-4 sm:text-2xl ms-7">
        {" "}
        <span className="text-gray-500">01 </span> Pick your destination
      </h2>
      <br />

    
        <section className="flex flex-col lg:flex-row  justify-center p-7">
          
          <div className="flex-2 flex justify-center">
            <img className="w-1/2 " src={data1[index].img} alt="" />
          </div>
          <div className="flex mt-6 lg:mt-0
            flex-col text-white flex-2">
            <div className="flex justify-center ">
              <ul
                className="flex sm:text-xl
            mb-6 justify-between w-full sm:w-9/12"
              >
                  {data1.map((e, i) => (
                  <li
            key={e.name}
            onClick={() => setindex(i)}
            className={`cursor-pointer ${index == i ?
                 "border-b-2" : ""
            }`}
          >
            {e.name}
          </li>
                   ))}
 
              
              </ul>
            </div>
            <div className="text-center flex flex-col items-center">
              <h1 className="text-7xl sm:text-9xl mb-3 ">{data1[index].name}</h1>
         <div className="sm:w-9/12">  
            <p className="text-gray-400 text-justify">{data1[index].details.text}</p> <br />
              <hr className="text-gray-600 " />
              <br />
              <div className="flex justify-between">
                <div className="flex flex-col">
                  <span className="text-gray-400">AVG. DISTANCE</span>
                  <span className="sm:text-3xl">{data1[index].details.distance}</span>{" "}
                </div>
                <div className="flex  flex-col">
                  <span className="text-gray-400">EST. TEAVEL TIME</span>
                  <span className=" sm:text-3xl">{data1[index].details.time}</span>{" "}
                </div>
              </div></div>
            </div>
          </div>
        </section>

      {/* //   </section> */}
    </section>
  );
}
