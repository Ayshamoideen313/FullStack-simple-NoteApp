import React, { useState } from "react";
import { registerUserApi } from "../services/api";
import toast from "react-hot-toast";




function Register() {
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState({
      username: "",
      email: "",
      password: "",
    });

    // ------------------
   

      const handleRegister = async () => {
        try {
          const data = await registerUserApi(form);
      
          toast.success("Registered successfully 🎉 Please login");
          setOpen(false);
      
        } catch (error) {
          toast.error(error.message);
        }
      };
      
    
      
    // ---------------
  return (
    <>
      {/* Register Button (Navbar) */}
      <button
        onClick={() => setOpen(true)}
        className="bg-lime-950 text-white rounded px-4 py-1
                   hover:bg-lime-900 hover:shadow transition"
      >
        Register
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

          <div className="w-full max-w-md rounded-xl bg-emerald-700 p-5 shadow-xl">

            <h3 className="text-xl font-semibold text-white mb-4 text-center">
              Register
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
                type="email"
                placeholder="Email"
                onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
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
                onClick={handleRegister}
                className="rounded-md px-4 py-2
                           bg-teal-900 text-white
                           hover:bg-teal-800 shadow transition"
              >
                Register
              </button>
            </div>



            <div className="mt-8">
                <p className="mx-3">Already have an accout ? <span className="text-white"> Login</span> to  your accound to get started. </p> 
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Register;
