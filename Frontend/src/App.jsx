import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Loader from "./Components/Loader/Loader";
import Topbar from "./Components/Topbar/Topbar";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import Home from "./Pages/Home/Home";
import ContactMain from "./Components/ContactMain/ContactMain";
import BlogMain from "./Components/BlogMain/BlogMain";
import GalleryMain from "./Components/GalleryMain/GalleryMain";
import FaqMain from "./Components/FaqMain/FaqMain";
import ServiceMain from "./Components/ServiceMain/ServiceMain";
import About from "./Pages/About/About";
import FloatingIcons from "./Components/FloatingIcons/FloatingIcons";
import BlogDetails from "./Pages/BlogDetails/BlogDetails";
import BoatService from "./Pages/BoatService/BoatService";
import MigratoryBirds from "./Pages/MigratoryBirds/MigratoryBirds";
import SaltWaterCrocodile from "./Pages/SaltWaterCrocodile/SaltWaterCrocodile";
import MangroveForest from "./Pages/MangroveForest/MangroveForest";
import SkyWalk from "./Pages/SkyWalk/SkyWalk";
import Deer from "./Pages/Deer/Deer";
import WhiteCrocodile from "./Pages/WhiteCrocodile/WhiteCrocodile";
import JungleTrakking from "./Pages/JungleTrakking/JungleTrakking";
import Museum from "./Pages/Museum/Museum";
import NarrowCreek from "./Pages/NarrowCreek/NarrowCreek";
import OliveRidleyTurtles from "./Pages/OliveRidleyTurtles/OliveRidleyTurtles";
import SeaFood from "./Pages/SeaFood/SeaFood";
import HuntingTower from "./Pages/HuntingTower/HuntingTower";
// import EnquireNow from "./Components/EnquireNow/EnquireNow";
import Auth from "./Pages/Auth/Auth";
import Profile from "./Pages/Profile/Profile";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <AuthProvider>
      {/* Shows only on first visit / page refresh, then removes itself after 3s */}
      <Loader />

      <BrowserRouter>
        <ScrollToTop />
        <Topbar />
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<ContactMain />} />
          <Route path="/blog" element={<BlogMain />} />
          <Route path="/blog/:slug" element={<BlogDetails />} />
          <Route path="/gallery" element={<GalleryMain />} />
          <Route path="/faq" element={<FaqMain />} />
          <Route path="/service" element={<ServiceMain />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog-details" element={<BlogDetails />} />

          {/* Authentication & User Profile Routes */}
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Auth />} />
          <Route path="/forgot-password" element={<Auth />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route path="/services/boat-service" element={<BoatService />} />
          <Route path="/services/migratory-birds-point" element={<MigratoryBirds />} />
          <Route path="/services/saltwater-crocodiles" element={<SaltWaterCrocodile />} />
          <Route path="/services/mangrove-forests" element={<MangroveForest />} />
          <Route path="/services/sky-walk" element={<SkyWalk />} />
          <Route path="/services/deer" element={<Deer />} />
          <Route path="/services/white-crocodile" element={<WhiteCrocodile />} />
          <Route path="/services/jungle-trekking" element={<JungleTrakking />} />
          <Route path="/services/museum" element={<Museum />} />
          <Route path="/services/narrow-creek" element={<NarrowCreek />} />
          <Route path="/services/olive-ridley-turtles" element={<OliveRidleyTurtles />} />
          <Route path="/services/sea-food" element={<SeaFood />} />
          <Route path="/services/hunting-tower" element={<HuntingTower />} />
        </Routes>

        <Footer />
        <FloatingIcons />
        {/* <EnquireNow /> */}
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;