import React from "react";

import Login from "./Login";
import Register from "./Register";

function Navbar({ isAuth, setIsAuth , search, setSearch }) {

  const handleLogout = () => {
    localStorage.clear();
    setIsAuth(false); // 

  }
    
  return (
    <>
      <nav className="bg-teal-700">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-3">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              className="rounded-full border-2 border-emerald-500 w-16 h-16 p-1"
              src="https://krstationers.com/wp-content/uploads/2021/12/KRDB002401-2.jpg"
              alt="logo"
            />
            <h3 className="font-bold text-2xl text-white tracking-wide">
              NOTES_APP
            </h3>
          </div>

          {/* 🔍 Search bar only after login */}
          {isAuth && (
            <div className="bg-white text-gray-700 rounded-full px-4 py-2 border border-emerald-900 flex items-center w-64 md:w-80">
              <input
               value={search}
               onChange={(e) => setSearch(e.target.value)}
                type="text"
                placeholder="Search notes..."
                className="bg-transparent outline-none w-full"
              />
            </div>
          )}

          {/* Buttons */}
          <div className="flex items-center gap-3">
            {!isAuth ? (
              <>
               {/* Buttons right */}
        <div className="flex items-center gap-3">
          
                    <Login/>
          
                <Register/>
                 </div>
              </>
            ) : (
              <button
                onClick={handleLogout }
                  
             
                className="bg-lime-950 text-white px-4 py-1 rounded"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>

      
    </>
  );
}

export default Navbar
