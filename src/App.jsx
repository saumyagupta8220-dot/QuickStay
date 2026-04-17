import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'
import Home from './pages/Home';
import Footer from './components/Footer';
import AllRooms from './pages/AllRooms';
import Navbar from './components/NavBar';
import RoomDetails from './pages/RoomDetails';
import MyBoookings from './pages/MyBoookings';
import HotelReg from './components/HotelReg';
import Layout from './pages/HotelOwner/layout';
import Dashboard from './pages/HotelOwner/Dashboard';
import AddRoom from './pages/AddRoom';
import ListRoom from './pages/ListRoom';
const App= () => {
    const isOwnerPath = useLocation().pathname.includes("owner")
  return (
    <div>
    
      {!isOwnerPath && <Navbar />}
      {false && <HotelReg/>}
      <div className='min-h-[70vh]'>
        <Routes>
           <Route path='/' element={<Home/>} />
           <Route path='/rooms' element={<AllRooms/>} />
           <Route path='/rooms/:id' element={<RoomDetails/>} />
           <Route path='/my-bookings' element={<MyBoookings/>} />
           <Route path='/owner' element={<Layout/>}>
           <Route index element={<Dashboard/>} />
           <Route  path="add-room" element={<AddRoom/>} />
           <Route path="list-room"element={<ListRoom/>} />

           </Route>

        </Routes>
        </div>
        <Footer/>
    </div>
  )
}

export default App