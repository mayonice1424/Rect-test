import { useState } from "react";

const Navbar = () => {
  const menuItems = ["About", "Service", "Portfolio", "Team", "Contract"];

  const [activeItem, setActiveItem] = useState("About"); 

  const handleClick = (item:any) => {
    setActiveItem(item);
  };

  return (
    <div className="flex bg-white h-20 w-full overflow-hidden items-center justify-around">
      {menuItems.map((item) => (
        <div
          key={item}
          className={`flex flex-col md:rounded-ss-3xl w-full h-20 justify-center items-center cursor-pointer ${
            activeItem === item
              ? " text-black" 
              : "bg-transparent text-gray-500" 
          }`}
          onClick={() => handleClick(item)} 
        >
          {item}
        </div>
      ))}
    </div>
  );
};

export default Navbar;
