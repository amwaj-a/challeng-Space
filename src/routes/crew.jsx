import { useState } from "react";
import Nav from "../Nav";
import bg from "../assets/crew/background-crew-desktop.jpg";
import img1 from "../assets/crew/image-anousheh-ansari.webp";
import img2 from "../assets/crew/image-douglas-hurley.webp";
import img3 from "../assets/crew/image-mark-shuttleworth.webp";
import img4 from "../assets/crew/image-victor-glover.webp";
export default function crew(params) {
  const [index, setindex] = useState(0);
  const data3 = [
    {
      title: "Commander",
      name: "Douglas Hurley",
      text: (
        <p>
          Douglas Gerald Hurley is an American engineer, former Marine Corps
          pilot and former NASA astronaut. He launched into space for the third
          time as commander of Crew Dragon Demo-2.
        </p>
      ),
      img: img2,
    },
    {
      title: "Flight Engineer",
      name: "Anousheh Ansari ",
      text: (
        <p>
          Anousheh Ansari is an Iranian American engineer and co-founder of
          Prodea Systems. Ansari was the fourth self-funded space tourist, the
          first self-funded woman to fly to the ISS, and the first Iranian in
          space.
        </p>
      ),
      img: img1,
    },
    {
      title: "Pilot",
      name: "Victor Gloverv",
      text: (
        <p>
           Pilot on the first operational flight of the SpaceX Crew Dragon to the 
  International Space Station. Glover is a commander in the U.S. Navy where 
  he pilots an F/A-18.He was a crew member of Expedition 64, and served as a 
  station systems flight engineer.      </p>
      ),
      img: img4,
    },
    {
      title: "Mission Specialist",
      name: "Mark Shuttleworth",
      text: (
        <p>
   Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind 
  the Linux-based Ubuntu operating system. Shuttleworth became the first South 
  African to travel to space as a space tourist.

        </p>
      ),
      img: img3,
    },
  ];
  return (
    <section
      className="bg-[url('../src/assets/crew/background-crew-mobile.jpg')]
     sm:bg-[url('../src/assets/crew/background-crew-tablet.jpg')] 
     md:bg-[url('../src/assets/crew/background-crew-desktop.jpg')]
     bg-cover min-h-screen
                bg-center bg-no-repeat flex flex-col"
   
    >
      <Nav />
      <br />
      <h2 className="m-4 sm:text-2xl ms-7">
        {" "}
        <span className="text-gray-500">02 </span> Meet your crew
      </h2>
      <br />
      <section className="flex flex-col-reverse sm:flex-col 
    items-center lg:flex-row  justify-evenly ">
      
      {/* <div className="flex-1 border-2"></div> */}
        <div className="ms-7 mb-4  px-4 flex-2 flex flex-col-reverse sm:flex-col  justify-center ">
        <div className=" h-full flex flex-col items-center lg:items-start
        justify-center">
              <h2 className=" sm:text-4xl text-gray-500">{data3[index].title}</h2>
          <h1 className="text-xl sm:text-4xl my-3">{data3[index].name}</h1>

          <p className="text-justify sm:w-2xl text-gray-400 pe-5">
            {data3[index].text}
          </p>
        </div>
          <div className="flex justify-center lg:justify-start sm:mb-4  mt-auto gap-3 p-3 ">
            {data3.map((e, i) => (
              <button
                onClick={() => setindex(i)}
                className={`
                    cursor-pointer
                border
                
                 rounded-xl h-3 w-3 
                ${i == index ? `bg-white` : ` border-gray-500 `} `}
              ></button>
            ))}
            
          </div>
        </div>
        <div className="flex-2 items-center  flex ">
          <img className="h-[40vh] lg:h-[70vh] " src={data3[index].img} alt="" srcset="" />
        </div>
      </section>
    </section>
  );
}
