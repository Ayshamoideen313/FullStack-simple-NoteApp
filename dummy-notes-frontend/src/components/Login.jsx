import React, { useState } from "react";
import { loginUserApi } from "../services/api";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";



function Login() {
    const navigate=useNavigate()
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState({
      username: "",
      password: "",
    });
//   ------------


const handleLogin = async () => {
    try {
      const data = await loginUserApi(form);
  
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
  
      toast.success("Login successful ✅");
      setOpen(false);
      navigate("/home");
      window.location.reload()
  
    } catch (error) {
      toast.error(error.message);
    }
  };
  
// ----------------
  return (
    <>
      {/* Login Button (Navbar) */}
      <button
        onClick={() => setOpen(true)}
        className="bg-lime-950 text-white rounded px-4 py-1
                   hover:bg-lime-900 hover:shadow transition"
      >
        Login
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

          <div className="w-full max-w-md rounded-xl bg-emerald-700 p-5 shadow-xl">

            <h3 className="text-xl font-semibold text-white mb-4 text-center">
              Login
            </h3>

            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Username"
                onChange={(e) =>
                    setForm({ ...form, username: e.target.value })
                  }                className="w-full rounded-md px-3 py-2
                           bg-emerald-800 text-white
                           placeholder-emerald-300
                           outline-none focus:ring-2 focus:ring-emerald-400"
              />

              <input
                type="password"
                placeholder="Password"
                onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }                className="w-full rounded-md px-3 py-2
                           bg-emerald-800 text-white
                           placeholder-emerald-300
                           outline-none focus:ring-2 focus:ring-emerald-400"
              />
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => setOpen(false)}
                className="rounded-md px-4 py-2
                           bg-emerald-900 text-white
                           hover:bg-emerald-800 transition"
              >
                Cancel
              </button>

              <button
              onClick={handleLogin}
                className="rounded-md px-4 py-2
                           bg-teal-900 text-white
                           hover:bg-teal-800 shadow transition"
              >
                Login
              </button>
            </div>

            <div className="mt-8">
                <p className="mx-3">Don`t have an accout ? <span className="text-white"> Register</span>  your details to get started. </p> 
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default Login;
