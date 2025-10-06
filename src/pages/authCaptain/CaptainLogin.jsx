import React, { useState } from "react";
import { Link } from "react-router-dom";

function CaptainLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(email, password);
  };
  return (
    <div className="h-screen w-full   px-4 bg-white">
      <img
        className="w-20 mb-3"
        src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png"
        alt="Uber Logo"
      />

      <div className=" w-full flex flex-col items-center justify-center">
        <div className="w-full max-w-md bg-white p-6 rounded   ">
          <h2 className="text-2xl font-semibold mb-6 text-center"> Login to your Captain account</h2>

          <form onSubmit={submitHandler}>
             <label className="block text-sm font-medium mb-1">Email</label>
            <input
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded bg-[#eeeeee] mb-4 px-4 py-3   w-full text-base placeholder:text-sm"
              type="email"
              placeholder="Enter your email..."
            />
             <label className="block text-sm font-medium mb-1">Password</label>
            <input
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded bg-[#eeeeee] mb-5 px-4 py-3   w-full text-base placeholder:text-sm"
              type="password"
              placeholder="Enter your password..."
            />
            <button
              type="submit"
              className="bg-black font-medium text-white w-full rounded py-3 hover:bg-gray-900 transition"
            >
              Login
            </button>
            <p className="text-center mt-4">
             Join as a fleer... 
              <Link to='/captain-signup' className="text-blue-600">Register as a Captain</Link>
            </p>
          </form>
        </div>
      </div>

      <div className="w-full flex flex-col items-center justify-center  ">
        <div className="w-full max-w-md bg-white p-6 rounded border-t-1 border-gray-500">
          <Link
            to="/login"
            type="submit"
            className="bg-[#E8E8E8] flex items-center justify-center font-medium text-black w-full rounded py-3 transition"
          >
            Singn in as User
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CaptainLogin;
