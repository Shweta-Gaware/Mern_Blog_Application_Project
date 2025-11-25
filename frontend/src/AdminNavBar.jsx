import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import "./AdminNavBar.css";
import { FaUser, FaSignOutAlt, FaClipboardList } from 'react-icons/fa';
import { Navbar, Nav, Button, Container, NavDropdown } from 'react-bootstrap';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AdminNavBar = () => {
  const navigate = useNavigate(); // Initialize navigate hook

  const [admintoken, setAdmintoken] = useState("");
  const [adminUserId, setAdminUserId] = useState("");

  useEffect(() => {
    const admintokenFromCookie = Cookies.get('admintoken');
    console.log("admintokenFromCookie from dashboard", admintokenFromCookie);
    if (admintokenFromCookie) {
      setAdmintoken(admintokenFromCookie);
      try {
        const decodedToken = JSON.parse(atob(admintokenFromCookie.split('.')[1]));
        setAdminUserId(decodedToken.userId || '');
      } catch (error) {
        console.error('Error decoding token:', error);
      }
    }
  }, []);

  // Function to handle Logout
  const handleLogout = () => {
    Cookies.remove('admintoken');  // Clear admin token
    navigate('/adminLogin');  // Redirect to login page after logout
  };

  return (
    <Navbar bg="primary" variant="dark" expand="lg" className="shadow-lg navbar-custom">
      <Container> {/* Removed 'fluid' to make it full width */}
        <Navbar.Brand href="#" className="fw-bold text-light">
          <FaClipboardList className="me-2" /> Admin Dashboard
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            {/* Users Data Dropdown */}
            <NavDropdown title="Users" id="navbarScrollingDropdown" className="text-white">
              <NavDropdown.Item href="/adminDashborad" onClick={()=>{  toast.success('Redirecting to Admin Dashboard!');}}>
                <FaUser className="me-2" /> Users Data
              </NavDropdown.Item>
              <NavDropdown.Item href="/adminUserPosts" onClick={()=>{  toast.success('Redirecting to Users post!');}}>
                <FaClipboardList className="me-2" /> Users Posts
              </NavDropdown.Item>
            </NavDropdown>

            {/* Logout Button */}
            <Button variant="outline-light" onClick={()=>{toast.success("Admin logout successfully");handleLogout()}} className="ms-3 btn-logout">
              <FaSignOutAlt className="me-2" /> Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AdminNavBar;
