import { useState } from "react";
import Nav from "../Nav";
import bg from "../assets/technology/background-technology-desktop.jpg";
import img1 from "../assets/technology/image-launch-vehicle-portrait.jpg";
import img2 from "../assets/technology/image-space-capsule-portrait.jpg";
import img3 from "../assets/technology/image-spaceport-portrait.jpg";
export default function technology() {
  const [index, setIndex] = useState(0);
  const data3 = [
    {
      id: 1,
      name: "  Launch vehicle",
      text: (
        <>
          A launch vehicle or carrier rocket is a rocket-propelled vehicle used
          to carry a payload from Earth's surface to space, usually to Earth
          orbit or beyond. Our WEB-X carrier rocket is the most powerful in
          operation. Standing 150 metres tall, it's quite an awe-inspiring sight
          on the launch pad!
        </>
      ),
      img: img1,
    },
    {
      id: 2,
      name: "  Spaceport",
      text: (
        <>
          A spaceport or cosmodrome is a site for launching (or receiving)
          spacecraft, by analogy to the seaport for ships or airport for
          aircraft. Based in the famous Cape Canaveral, our spaceport is ideally
          situated to take advantage of the Earth’s rotation for launch. on the
          launch pad!
        </>
      ),
      img: img2,
    },
    {
      id: 3,
      name: "Space capsule",
      text: (
        <>
          A space capsule is an often-crewed spacecraft that uses a blunt-body
          reentry capsule to reenter the Earth's atmosphere without wings. Our
          capsule is where you'll spend your time during the flight. It includes
          a space gym, cinema, and plenty of other activities to keep you
          entertained.
        </>
      ),
      img: img3,
    },
  ];
  return (
    <section
      className="min-h-screen flex flex-col bg-cover
            bg-center bg-no-repeat "
      style={{ backgroundImage: `url(${bg})` }}
    >
      <Nav />
      <br />
      <h2 className="m-4 text-2xl ms-7">
        {" "}
        <span className="text-gray-500">03 </span> Space launch 101
      </h2>
      <br />
      <section className="flex justify-evenly p-7">
        <div className="items-center justify-evenly w-full flex gap-32">
          <ul className="  flex flex-col gap-7">
            {data3.map((e, i) => (
              <li
                className={`font-light border-gray-500 btn btn-xl p-9 text-4xl btn-circle
         bg-transparent ${index === i ? "   text-black  bg-white border-0" : "text-gray-300 border-2"}`}
                onClick={() => setIndex(i)}
              >
                {e.id}
              </li>
            ))}
          </ul>
          <div className="flex-2"> 
            
            <p className="text-gray-500 ">
  The terminology...</p>
  <br />
       <h2 className="text-4xl ">    {data3[index].name}</h2> 
       <br />
       <p className=" text-gray-500 text-justify pe-5">    {data3[index].text}</p>
       </div>
        </div>
        <div className="w-full justify-center flex"><img src={data3[index].img} alt="" className="" srcset="" /></div>
      </section>
    </section>
  );
}
