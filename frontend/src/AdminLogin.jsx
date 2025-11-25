import axios from 'axios'
import React, { useState } from 'react'
import { Button, Card, Container, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css';
import {  FaLock } from 'react-icons/fa';
import { MdEmail } from "react-icons/md";

const AdminLogin = () => {

    const navigate= useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    

    const adminLogin = async(e) =>{

        e.preventDefault()

        try{

            const response = await axios.post("http://localhost:5000/api/admin/loginAdmin", {email:email, password:password}, {
                withCredentials:true
            })

            setEmail("");
            setPassword("");
            console.log(response.data);

             setTimeout(() => navigate('/adminDashborad'), 1500);
                  toast.success('Login successful!', {
                    position: 'top-right',
                    autoClose: 3000,
                    hideProgressBar: true,
                    closeOnClick: true,
                    pauseOnHover: false,
                    draggable: true,
                    theme: 'colored',
                });


        }catch(error){

           
             toast.error('Failed to login! Please check your credentials.', {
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
    <div>
       
        {/* <div>
                
                <Form onSubmit={adminLogin}>
              
              <Form.Group className="mb-3" name="email"  >
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" placeholder="Enter Email" value={email} onChange={(e)=>{setEmail(e.target.value)}}></Form.Control>
              </Form.Group>
        
              <Form.Group className="mb-3" name="password" >
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" placeholder=" Enter Password" value={password} onChange={(e)=>{setPassword(e.target.value)}}></Form.Control>
              </Form.Group>
              <Button variant="primary" type="submit">
                Submit
              </Button>
            </Form>
            </div> */}

<div className="d-flex justify-content-center align-items-center vh-100 "   style={{ backgroundImage: "linear-gradient(360deg, white, blue)" , height: "100vh",position: "absolute",top: 0, left: 0, width: "100vw" }}>
      <Container className="text-center text-white">
        <h1 className="mb-4">Admin LOGIN FORM</h1>
        <Card className="p-4 shadow-lg text-white" style={{ maxWidth: '500px', margin: 'auto', backgroundImage: "linear-gradient(280deg, blue,indigo, violet)" }}>
          <Card.Body >
            <h2 className="mb-4"  style={{ marginLeft:"150px" }}>Sign In</h2>
            <Form onSubmit={adminLogin}>
              <Form.Group className="mb-3" controlId="formBasicUsername">
                <div className="d-flex align-items-center border-bottom border-secondary p-2 bg-white">
                  <MdEmail className="text-muted m-3 " />
                  <Form.Control type="email" placeholder="Enter Email" className="bg-transparent border-0 text-black" value={email} onChange={(e)=>{setEmail(e.target.value)}} />
                </div>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicPassword">
                <div className="d-flex align-items-center border-bottom border-secondary p-2 bg-white">
                  <FaLock className="text-muted m-3 " />
                  <Form.Control type="password" placeholder=" Enter Password" className="bg-transparent border-0 text-block"  value={password} onChange={(e)=>{setPassword(e.target.value)}}  />
                </div>
              </Form.Group>

              <Button variant="info" className="w-100 text-white" type="submit">
                LOGIN
              </Button>
            </Form>
            <div className="mt-3 " style={{marginLeft:"150px", color:"white"}}>
              <a href="#" style={{color:"white"}} >Forgot Password?</a>
            </div>
          </Card.Body>
        </Card>
       
      </Container>
    </div>
    </div>
  )
}

export default AdminLogin