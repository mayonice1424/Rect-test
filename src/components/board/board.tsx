import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../navbar/navbar";

const Board = () => {
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(true);
  useEffect(() => {
    // getData();
  }, []);

  const images = [
    "https://plus.unsplash.com/premium_photo-1711987494491-e2d3add52ff2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aWx1c3RyYXRpb24lMjBwb3J0YWl0fGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1751713971874-6c384101a5ef?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aWx1c3RyYXRpb24lMjBwb3J0YWl0fGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1732997345848-1084bb343b8b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGlsdXN0cmF0aW9uJTIwcG9ydGFpdHxlbnwwfHwwfHx8MA%3D%3D",
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleClick = (index: any) => {
    setActiveIndex(index);
  };

  return (
    <>
      <div className="flex bg-white h-screen overflow-hidden w-full">
        <div className="flex flex-col md:rounded-ss-3xl min-h-screen w-full">
          <div className="flex flex-row w-full justify-between">
            <div className="flex flex-col w-full h-screen">
              <Navbar />
              <Outlet />
            </div>
            <div
              className="relative w-full bg-white"
              style={{
                backgroundImage: `url(${images[activeIndex]})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "100%", // Make sure the height takes the full space
              }}
            >
              <div className="absolute bottom-10 left-4/5 transform -translate-x-1/2 flex space-x-4">
                {images.map((image, index) => (
                  <div
                    key={index}
                    className={`w-10 h-2 rounded-full border-2 flex items-center justify-center cursor-pointer ${
                      activeIndex === index
                        ? "border-orange-500 bg-orange-500"
                        : "border-gray-300 bg-white"
                    }`}
                    onClick={() => handleClick(index)}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Board;
