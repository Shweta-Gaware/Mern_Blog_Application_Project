
import AdminLogin from './AdminLogin';
import AdminRegistration from './AdminRegistration';
import './App.css'
import Dashboard from './Dashboard';
import LoginUserPosts from './LoginUserPosts';
// import ProfileStorage from './ProfileStorage';
import UserLogin from './UserLogin';
import UserRegistration from './UserRegistration';
import AdminDashboard from './AdminDashboard';
import AdminUserPosts from "./AdminUserPosts"
import {  Route, Routes } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import ForgotPassword from './ForgotPassword';
import VerifyOTP from './VerifyOTP';
import ResetPassword from './ResetPassword';

function App() {

  return (
    <>
    <ToastContainer position="top-right" autoClose={3000} />
   <Routes>
    <Route path="/userRegistration" element={<UserRegistration/>}/>
    <Route path="/userLogin" element={<UserLogin/>}/>
    <Route path='/dashboard' element={<Dashboard/>}/>
    <Route path='/ownPosts'  element={<LoginUserPosts/>}/> 

    <Route path="/adminRegistration" element={<AdminRegistration/>}/>
    <Route path="/adminLogin" element={<AdminLogin/>}/>
    <Route path="/adminDashborad" element={<AdminDashboard/>}/>
    <Route path="/adminUserPosts" element={<AdminUserPosts/>}/>

    <Route path='/forgot-Password' element={<ForgotPassword/>}/>
    <Route path='/verify-OTP' element={<VerifyOTP/>}/>
    <Route path='/reset-password' element={<ResetPassword/>}/>
   </Routes>
    </>
  )
}

export default App
