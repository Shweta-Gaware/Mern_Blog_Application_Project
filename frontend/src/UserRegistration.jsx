import React, { useState } from 'react'
import axios from "axios"
import { Link, useNavigate } from 'react-router-dom';
import { Container, Form, Button, Card, Row, Col } from 'react-bootstrap';
import { FaUser, FaLock } from 'react-icons/fa';
import { MdEmail } from "react-icons/md";
import { toast } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css';

const UserRegistration = () => {

  const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const  [email, setEmail] = useState("")
    // const [profilePic, setProfilePic] = useState(null)
    
    const FormSubmit = async(e)=>{

        e.preventDefault()

       try{

         await axios.post("http://localhost:5000/api/user/register" , {username:username, email:email, password:password})

         setUsername('');
         setEmail('');
         setPassword('');

        // alert("user registered successfully")

        // navigate("/userLogin")
        setTimeout(() => navigate('/userLogin'), 1500);
              toast.success('User registered successfully!', {
                position: 'top-right',
                autoClose: 3000,
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: false,
                draggable: true,
                theme: 'colored',
            });

       }catch(error){

               console.log("Registration Error:", error.response?.data);
        // alert(" Please enter valid data")
        toast.error('Failed to register user!', {
                    position: 'top-right',
                    autoClose: 3000,
                    hideProgressBar: true,
                    closeOnClick: true,
                    pauseOnHover: false,
                    draggable: true,
                    theme: 'colored',
                });
       }
    }
    
    
  return (
    <>
   
{/* style={{ backgroundImage: "linear-gradient(to right, indigo,blue,indigo)" */}
<div className="d-flex justify-content-center align-items-center vh-100 "  style={{ backgroundImage: "linear-gradient(135deg, #164e63, #0f172a, #164e63)" , height: "100vh",position: "absolute",top: 0, left: 0, width: "100vw" }}>
      <Container  className="text-center text-white">
     
        <h1 className="mb-2">Create Account</h1>
<p className="text-light mb-4">
  Register to access your blog dashboard
</p>
        <Row className="justify-content-center">
        <Col lg={4} md={6} sm={12}>
        <Card className="p-4 shadow-lg text-white" style={{ maxWidth: '500px', margin: 'auto', backgroundImage: "linear-gradient(135deg, #2e2a8c, #41406e)", borderRadius: "20px", }}>
          <Card.Body >

            <h2 className="mb-4 text-center">Sign Up</h2>
            <Form onSubmit={FormSubmit}>

            <Form.Group className="mb-3" controlId="formBasicUsername ">
                <div className="d-flex align-items-center  bg-white" style={{ borderRadius: "12px" , overflow: "hidden",  border: "1px solid #d1d5db"}}>
                  <FaUser className="text-muted m-2 " />
                  <Form.Control type="text" placeholder="Enter your name" className="bg-transparent border-0 text-black" onChange={(e)=> {setUsername(e.target.value)}} />
                </div>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicUsername">
                <div className="d-flex align-items-center bg-white" style={{ borderRadius: "12px", overflow: "hidden",  border: "1px solid #d1d5db"}}>
                  <MdEmail className="text-muted m-2 " />
                  <Form.Control type="email" placeholder="Enter Email" className="bg-transparent border-0 text-black" onChange={(e)=>{setEmail(e.target.value)}} />
                </div>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicPassword">
                <div className="d-flex align-items-center bg-white" style={{ borderRadius: "12px" , overflow: "hidden",  border: "1px solid #d1d5db"}}>
                  <FaLock className="text-muted m-2 " />
                  <Form.Control type="password" placeholder=" Enter Password" className="bg-transparent border-0 text-black" onChange={(e)=>{setPassword(e.target.value)}} />
                </div>
              </Form.Group>

              {/* Image Upload Field */}
              {/* <Form.Group className="mb-3" controlId="formBasicImage">
                <Form.Label className="text-white">Upload Profile Image</Form.Label>
                <Form.Control type="file" accept="image/*"  className="bg-white text-dark" />
              </Form.Group> */}

              

              <Button variant="info" className="w-100 text-white" type="submit" style={{ background: "linear-gradient(135deg, #06b6d4, #3b82f6)",  borderRadius: "12px", fontWeight: "600"}} >
               REGISTER
              </Button>
            </Form>
            <br />
            <p className="text-center text-white mt-3 mb-0"> 
             Already have an account?{' '}
              <Link to={"/userLogin"}  style={{ color: "#67e8f9", textDecoration: "none" }}>Sign in </Link>
            </p>
          </Card.Body>
        </Card>
        </Col>
        </Row>
      </Container>
    </div>
  
    
    </>
  )
}

export default UserRegistration;