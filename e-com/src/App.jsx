import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Product from './components/Product';
import About from './components/About';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import axios from 'axios';
import Slider from './components/Sliders';
import Footer from './components/Footer';
import Single from './components/Single';
import CategoryPro from './components/CategoryPro';

const App = () => {
  const [location, setLocation] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(false);

  const getLocation = async () => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        // console.log(" Coords:", latitude, longitude);

        //  ****************** BigDataCloud API (no CORS issue)*****************
        const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;

        try {
          const response = await axios.get(url);
          // console.log("Location Data:", response.data);

          const city =
            response.data.city ||
            response.data.locality ||
            response.data.principalSubdivision ||
            "Unknown";
          const state = response.data.principalSubdivision || "";
          const country = response.data.countryName || "";

          
          setLocation({
            city,
            state,
            country,
          });

          setOpenDropdown(false);
        } catch (error) {
          console.error("Error fetching location:", error);
        }
      },
      (err) => {
        console.error(" Geolocation Error:", err);
      }
    );
  };

  useEffect(() => {
    getLocation();
  }, []);

  return (
    <BrowserRouter>
      <Navbar
        location={location}
        getLocation={getLocation}
        openDropdown={openDropdown}
        setOpenDropdown={setOpenDropdown}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path='/product/:id'element={<Single/>}/>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart location={location} getLocation ={getLocation}/>} />
        <Route path="/slider" element={<Slider />} />
        <Route path='/category/:category' element={<CategoryPro/>}Route/>
          <Route path="/single/:id" element={<Single />}Route />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
};

export default App;
