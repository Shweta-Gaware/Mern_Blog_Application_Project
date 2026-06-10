import './SideBar.css';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cookies from 'js-cookie';
import React, { useContext, useEffect, useState } from 'react';
import { Nav, Navbar, Button, Modal, Form, Row, Col } from 'react-bootstrap';
import { FaHome, FaBlog, FaUser, FaSignOutAlt } from "react-icons/fa";
import { IoCreateOutline } from "react-icons/io5";
import { profileConetxt } from './ProfileStorage';
import { GrFormView } from "react-icons/gr";
import { useNavigate } from 'react-router-dom';
import {DeleteAccountContext} from "./DeleteAccount"
import { GiPostStamp } from "react-icons/gi";
import { BiSolidDashboard } from "react-icons/bi";
import { TiUserDelete } from "react-icons/ti";
// import { FaUserEdit } from "react-icons/fa";


const SideBar = () => {


     const navigate = useNavigate()

    const [token, setToken] = useState('');
      const [userId, setUserId] = useState('');
      const [show, setShow] = useState(false); // Modal for view profile state

      const [createBlogModal, setCreateBlogModal] = useState(false)
      
      const { handleOnEditUserProfile , handleonProfile, viewUser, username, setUsername, email, setEmail, title, setTitle, description, setDescription, handleOnCreateBlog, handleOnUpdateDefaultPic, profilePic, setProfilePic} = useContext(profileConetxt);

      const {handleOnDeleteAccount} = useContext(DeleteAccountContext)


      useEffect(() => {
        const tokenFromCookie = Cookies.get("token");
        if (tokenFromCookie) {
            setToken(tokenFromCookie);
    
            try {
                const decodedToken = JSON.parse(atob(tokenFromCookie.split(".")[1]));
                setUserId(decodedToken.userId || "");
            } catch (error) {
                console.error("Error decoding token:", error);
            }
        }
    }, []);
    
    
         

  
  const handleLogout = async () => {

    //for logout no nrrd to create backend code or no need to call specific api for logout, you can do both way like y using api or by removing cookies
    try {
        // Make POST request to logout
        // const response = await axios.post("http://localhost:5000/api/user/logout",  {
        //     withCredentials: true  // Send cookies with the request
        // });

        // If the response is successful (status 200), navigate to login page
        // if (response.status === 200) {

           // Remove token from cookies (if needed)
           Cookies.remove('token');

          console.log("token", token)
         


        navigate("/userLogin");
        toast.success("LogOut successfully!", {
                  position: "top-right",
                  autoClose: 3000,
                  hideProgressBar: true,
                  closeOnClick: true,
                  pauseOnHover: false,
                  draggable: true,
                  theme: "colored",
                });

        // }
    } catch (error) {
        console.error('Logout Error:', error);
        alert('Error logging out. Please try again.');
    }}


  return (
    <>
    <div className="sidebar">
      <Navbar.Brand className="brand">Dashboard</Navbar.Brand>
      <Nav className="sidebar-nav">

        <Button className="sidebar-btn" onClick={() => { handleonProfile(); setShow(true); }}>
          <GrFormView /> Profile
        </Button>

        <Button className="sidebar-btn" onClick={() => setCreateBlogModal(true)}>
          <IoCreateOutline /> Create
        </Button>

        <Button className="sidebar-btn" onClick={() =>  {toast.success("This is your own posts"); navigate('/ownPosts')}}>
          <GiPostStamp /> Your Posts
        </Button>

        <Button className="sidebar-btn" onClick={() => {toast.success("This is dashboard"); navigate('/dashboard')}}>
          <BiSolidDashboard /> Dashboard
        </Button>

        <Button className="sidebar-btn" onClick={() => {toast.success("Account deleted successfully"); handleOnDeleteAccount() , navigate('/')}}>
          <TiUserDelete /> Delete Account
        </Button>

        <Button className="sidebar-btn logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </Button>

      </Nav>

      {/* Profile Modal */}
      <Modal show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Your Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {viewUser ? (
            <Form>
             <Form.Group className="mb-3" style={{ textAlign: "center" }}>
    {viewUser?.profilePic ? (
        <img
            src={`http://localhost:5000${viewUser.profilePic}`} // Ensure full path
            alt="Profile"
            style={{ width: "100px", height: "100px", borderRadius: "50%" }}
        />
    ) : (
        <p>No Profile Image</p>
    )}

    <Form.Control
        type="file"
        accept="image/*"
        onChange={(e) => setProfilePic(e.target.files[0])}
        className="mt-2"
    />
    
    <Button variant="primary" className="mt-2" onClick={handleOnUpdateDefaultPic}>
        Upload New Profile Pic
    </Button>
</Form.Group>

        

              <Form.Group className="mb-3">
                <Form.Label style={{ color: "white"}}>UserName: {viewUser.username}</Form.Label>
                <Form.Control type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label style={{ color: "white"}}>Email: {viewUser.email}</Form.Label>
                <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </Form.Group>

              <Button onClick={async()=>{ await handleOnEditUserProfile(); setTimeout(()=>{setShow(false) , 1000})  }} variant="success" className="w-100">
                Update Profile
              </Button>
            </Form>
          ) : (
            <p>Loading profile...</p>
          )}
        </Modal.Body>
      </Modal>

      {/* Create Blog Modal */}
      <Modal show={createBlogModal} onHide={() => setCreateBlogModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Create a New Blog</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label style={{ color: "white"}}>Blog Title</Form.Label>
              <Form.Control type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label style={{ color: "white"}}>Blog Description</Form.Label>
              <Form.Control as="textarea" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
            </Form.Group>

            <Button  onClick={async () => { await handleOnCreateBlog(); setTimeout(() => setCreateBlogModal(false)); window.location.reload()// Delay closing modal
  }}
  variant="primary"
  className="w-100">
              Create Blog
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

    </div>
    </>
  );
};

export default SideBar;
