import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from './pages/Home';
import Hero from './pages/Hero';
import { Toaster } from "react-hot-toast";


function App() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));
  const [search, setSearch] = useState("");

  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Navbar search={search} setSearch={setSearch} isAuth={isAuth} setIsAuth={setIsAuth} />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route
          path="/home"
          element={isAuth ? <Home  search={search}/> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
