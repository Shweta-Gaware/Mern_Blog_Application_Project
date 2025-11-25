import axios from 'axios'
import React, { useState } from 'react'
import { Button, Card, Container, Form } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaLock } from 'react-icons/fa';
import { MdEmail } from "react-icons/md";
import { toast } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css';
import "./index.css"

const AdminRegistration = () => {

  const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [email, setEmail] =  useState("")
    const [password , setPassword] = useState("")


    const adminRegistration = async(e) =>{

        e.preventDefault()

       try{

        const Response = await axios.post("http://localhost:5000/api/admin/registerAdmin", {username:username, email:email, password:password})

        setUsername("");
        setEmail("");
        setPassword("");

        console.log("Response", Response.data)
                // alert(" Admin registration done successfully")

                setTimeout(() => navigate('/adminLogin'), 1500);
                              toast.success('Admin registered successfully!', {
                                position: 'top-right',
                                autoClose: 3000,
                                hideProgressBar: true,
                                closeOnClick: true,
                                pauseOnHover: false,
                                draggable: true,
                                theme: 'colored',
                            });

       }catch(error){

        // alert(" Please enter valid data")
          toast.error('Failed to register admin!', {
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
   

<div className="d-flex justify-content-center align-items-center vh-100 "   style={{ backgroundImage: "linear-gradient(360deg, white, blue)" , height: "100vh",position: "absolute",top: 0, left: 0, width: "100vw" }}>
      <Container className="text-center text-white px-3">
        <h1 className="mb-4 ">ADMIN REGISTRATION FORM</h1>
        <Card className="p-4 shadow-lg text-white" style={{ maxWidth: '500px', margin: 'auto', backgroundImage: "linear-gradient(280deg, blue,indigo,violet)" }}>
          <Card.Body >

            <h2 className="mb-4"  style={{ marginLeft:"150px" }}>Sign Up</h2>
            <Form onSubmit={adminRegistration}>

            <Form.Group className="mb-3" controlId="formBasicUsername">
                <div className="d-flex align-items-center border-bottom border-secondary p-2 bg-white">
                  <FaUser className="text-muted m-3 " />
                  <Form.Control type="text" placeholder="Enter your name" className="bg-transparent border-0 text-black" onChange={(e)=> {setUsername(e.target.value)}} />
                </div>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicUsername">
                <div className="d-flex align-items-center border-bottom border-secondary p-2 bg-white">
                  <MdEmail className="text-muted m-3 " />
                  <Form.Control type="email" placeholder="Enter Email" className="bg-transparent border-0 text-black" onChange={(e)=>{setEmail(e.target.value)}} />
                </div>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicPassword">
                <div className="d-flex align-items-center border-bottom border-secondary p-2 bg-white">
                  <FaLock className="text-muted m-3 " />
                  <Form.Control type="password" placeholder=" Enter Password" className="bg-transparent border-0 text-block" onChange={(e)=>{setPassword(e.target.value)}} />
                </div>
              </Form.Group>

              {/* Image Upload Field */}
              {/* <Form.Group className="mb-3" controlId="formBasicImage">
                <Form.Label className="text-white">Upload Profile Image</Form.Label>
                <Form.Control type="file" accept="image/*"  className="bg-white text-dark" />
              </Form.Group> */}

              

              <Button variant="info" className="w-100 text-white" type="submit" >
               REGISTER
              </Button>
            </Form>
            <br />
            <p  style={{color:"white", marginLeft:"100px"}}>  
             Already have an account?{' '}
              <Link to={"/adminLogin"} style={{color:"white"}}>Sign in </Link>
            </p>
          </Card.Body>
        </Card>
       
      </Container>
    </div>
    
    </>
  )
}

export default AdminRegistration