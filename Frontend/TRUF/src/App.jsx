


import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Turf from "./components/Turf";
import Cards from "./components/Cards";
import TurfResultsPage from "./components/Results";
import Front from './components/Front';
import One from './components/One';
 import Sign from './components/Sign';
import AdminDashboard from "./components/AdminDashboard";
import ManageTurfs from "./components/ManageTurf";
import AddTurf from "./components/AddTurf";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import UserTurf from "./components/UserTurf";
import BookingPage from "./components/BookingPage";
import ManageBookings from "./components/ManageBookings";
import PaymentPage from "./components/PaymentPage";
import ManagePayment from "./components/ManagePayment";
import Footer from "./components/Footer";
import SuccessPage from "./components/Success";


const App = () => {
  const location = useLocation();
  //const hideNavbarOn = ["/","/admindashboard","/manageturf","/profile","/add"];
  //const shouldShowNavbar = !hideNavbarOn.includes(location.pathname);
  const hideGobalComponents=location.pathname==="/"|| location.pathname==="/admindashboard"||location.pathname==="/profile"||location.pathname==="/add"||location.pathname==="/manageturf"||location.pathname==="/manage"||location.pathname==="/payment"||location.pathname==="/managepayment"

  return (
    <>
         {!hideGobalComponents && <Navbar />}   
      <Routes>
           <Route path="/" element={<Front/>} />
        <Route path="/sign" element={<Sign />} />
        <Route path="/one" element={<One />} />
        <Route path="/admindashboard" element={ <AdminDashboard/>} />
        <Route path="/cards" element={<Turf />} />
        <Route path="/turf" element={<Cards />} />
        <Route path="/manageturf" element={<ManageTurfs />} />
        <Route path="/userturf" element={<UserTurf/>}/>
        <Route path="/profile" element={<Profile/>} />
        <Route path="/result" element={<TurfResultsPage />} /> 
        <Route path="/add" element={<AddTurf/>} /> 
        
      <Route path="/booking/:turfId" element={<BookingPage />} />
      <Route path="//payment/:bookingId" element={<PaymentPage />} />
      <Route path='/managepayment' element={<ManagePayment/>}/>

        <Route  path='/manage' element={<ManageBookings/>}/>
        <Route path='/success' element={<SuccessPage/>}/>
        
        
      </Routes>
       {!hideGobalComponents && <Footer/>}
          
    </>
  );
};

export default App;

