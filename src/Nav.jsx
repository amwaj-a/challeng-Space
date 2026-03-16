import logo from "./assets/shared/logo.svg";
import { Link } from "react-router-dom";
export default function Nav() {
  function links(num, tit) {
    return (
      <li
        className="hover:border-b-white text-sm 
        
        font-sans
        font-light
    border-2 border-transparent
      self-stretch bg-transparent"
      >
        <Link to={tit=='HOME'?'/':`/${tit}`} className="bg-transparent">
          <span className="font-bold">0{num}</span> {tit}
        </Link>
      </li>
    );
  }

  return (
    <div
      className="navbar 
    text-gray-50
     backdrop-blur-md
     
        shadow-sm mt-6 "
    >
      <div className="navbar-start flex-1 ">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn
           btn-ghost lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content
             bg-gray-800 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>{links("0", "HOME")}</li>
            <li>{links("1", "DESTINATION")}</li>
            <li>{links("2", "CREW")}</li>
            <li>{links("3", "TECHNOLOGY")}</li>
          </ul>
        </div>
        <a className="hidden md:flex ms-8 text-xl">
          <img src={logo} alt="" />
        </a>
      </div>
      <div className="navbar-center flex-2">
        <hr className=" w-40 sm:w-96  text-gray-800 " />
      </div>
      <div
        className="navbar-end hidden justify-start
         lg:flex flex-5 md:flex-3 self-stretch"
      >
        <ul
          className="menu menu-horizontal  
        self-stretch items-center "
        >
          {links("0", "HOME")}
          {links("1", "DESTINATION")}
          {links("2", "CREW")} {links("3", "TECHNOLOGY")}
        </ul>
      </div>
    </div>
  );
}
