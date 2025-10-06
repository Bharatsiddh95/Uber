import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="flex flex-col lg:flex-row h-screen w-full">
      
 
      <div className="h-screen bg-[url('https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=552/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy83NmJhZjFlYS0zODVhLTQwOGMtODQ2Yi01OTIxMTA4NjE5NmMucG5n')] 
                  bg-cover bg-center lg:w-1/2 w-full">
        <img
          className="w-16 ml-8"
          src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png"
          alt="Uber Logo"
        />
      </div>

       
      <div className="bg-white py-4 pb-7 px-4 lg:w-1/2 w-full   flex flex-col    justify-center">
        <h2 className="text-3xl font-bold">Get Started with Uber</h2>
        <Link to='/login' className="flex items-center justify-center w-full bg-black text-white py-3 rounded mt-4">
          Continue
        </Link>
      </div>
    </div>
  );
}

export default Home;
