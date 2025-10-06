import React, { useState } from "react";

import { Link } from "react-router-dom";
function CaptainSignup() {
      const [firstName, setFristName] = useState("");
      const [lastName, setLastName] = useState("");
      const [email, setEmail] = useState("");
      const [password, setPassword] = useState("");
      const [userData, setUserData] = useState({});
      const submitHandler = (e) => {
        e.preventDefault();
        setUserData({
          fullName: {
            firstName: firstName,
            lastName: lastName
          },
          email: email,
          password: password
        });
        console.log(userData);
        setEmail('');
        setFristName('');
        setLastName('');
        setPassword('');
        
      };
  return (
      <div className="h-screen w-full   px-4 bg-white">
      <img
        className="w-20 mb-6"
        src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png"
        alt="Uber Logo"
      />

      <div className=" w-full flex flex-col items-center justify-center">
        <div className="w-full max-w-md bg-white p-6 rounded   ">
          <h2 className="text-2xl font-semibold mb-6 text-center">
            
            Sign up to your Captain account
          </h2>

          <form onSubmit={submitHandler}>
            <div className="flex gap-3 mb-4">
              <div className="w-1/2">
                <label className="block text-sm font-medium mb-1">
                  First Name
                </label>
                <input
                  required
                  value={firstName}
                  onChange={(e) => setFristName(e.target.value)}
                  name="firstName"
                  type="text"
                  placeholder="John"
                  className="w-full rounded bg-[#eeeeee] px-4 py-3   text-base placeholder:text-sm"
                />
              </div>

              <div className="w-1/2">
                <label className="block text-sm font-medium mb-1">
                  Last Name
                </label>
                <input
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  name="lastName"
                  type="text"
                  placeholder="Doe"
                  className="w-full rounded bg-[#eeeeee] px-4 py-3   text-base placeholder:text-sm"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                required
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="you@example.com"
                className="w-full rounded bg-[#eeeeee] px-4 py-3   text-base placeholder:text-sm"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                required
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="••••••••"
                className="w-full rounded bg-[#eeeeee] px-4 py-3   text-base placeholder:text-sm"
              />
            </div>
            <button
              type="submit"
              className="bg-black font-medium text-white w-full rounded py-3 hover:bg-gray-900 transition"
            >
                Sign Up
            </button>
            <p className="text-center mt-4">
              Already have an account.. ?
              <Link to="/captain-login" className="text-blue-600">
                Sign In
              </Link>
            </p>
          </form>
        </div>
      </div>

      <div className="w-full flex flex-col items-center justify-center  ">
        <p className="text-xs text-center">
          By continuing, you agree to calls, including by autodialer, WhatsApp,
          or texts from Uber and its affiliates.
        </p>
      </div>
    </div>
  )
}

export default CaptainSignup