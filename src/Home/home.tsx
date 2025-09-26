import { useState } from "react";

const Home = () => {
  return (
    <div className="w-full h-full bg-white">
      <div className="text-center py-12">
        <div className="flex  w-full text-start mx-16 font-extrabold text-neutral-400">
          <h4>HELLO WORLD!</h4>
        </div>
        <div className="flex  w-full text-start mx-16 font-extrabold text-neutral-400">
          <h1 className="text-5xl font-bold text-black">
            We are creative agency.
          </h1>
        </div>
        <div className="flex  flex-wrap text-start mx-16 font-extrabold text-neutral-400">
          <h1 className="text-5xl font-bold text-black">
            We build digital work that you will love!
          </h1>
        </div>
        <div className="mt-6 py-5 mx-16 w-1/4 bg-orange-400 text-white  text-lg">
          Explore our portfolio →
        </div>
      </div>

      <div className="flex justify-between px-16 h-1/2 items-center mb-10 bg-white gap-8">
        <div className="max-w-xs w-full bg-white shadow-xl rounded-xl p-6 text-center">
          <div className="flex justify-center">
            <div className="bg-blue-500 text-white p-4 rounded-full">
              <svg
                className="w-8 h-8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>
          <h3 className="text-2xl font-semibold mt-4">Web Design Project</h3>
          <p className="text-gray-500 mt-2">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque.
          </p>
        </div>

        <div className="max-w-xs w-full bg-white shadow-xl rounded-xl p-6 text-center">
          <div className="flex justify-center">
            <div className="bg-green-500 text-white p-4 rounded-full">
              <svg
                className="w-8 h-8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>
          <h3 className="text-2xl font-semibold mt-2 mx-10">Digital Artwork</h3>
          <p className="text-gray-500 mt-2">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque.
          </p>
        </div>

        <div className="max-w-xs w-full bg-white shadow-xl rounded-xl p-6 text-center">
          <div className="flex justify-center">
            <div className="bg-teal-500 text-white p-4 rounded-full">
              {/* Icon goes here */}
              <svg
                className="w-8 h-8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>
          <h3 className="text-2xl font-semibold mt-4">Website Development</h3>
          <p className="text-gray-500 mt-2">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
