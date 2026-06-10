import React, { useState } from 'react'
import axios from "axios"
import { Button, Col, Container, Row, Form, Card } from 'react-bootstrap'
import {  useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css';


const ForgotPassword = () => {

     const navigate = useNavigate()

    const [email, setEmail] = useState("")

    const handleOnSendOTP = async(e) =>{

      e.preventDefault(); // Prevents page reload

       try{
       const response = await axios.post("http://localhost:5000/api/user/forgot-Password", {email:email})

        console.log("response", response.data)
          toast.success("OTP sent successful!", {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: true,
    closeOnClick: true,
    pauseOnHover: false,
    draggable: true,
    theme: "colored",
  });

  setEmail("");

  console.log("OTP sent successfully", response.data.otp);

  setTimeout(() => navigate("/verify-OTP"), 1500);

       }catch(error){
        console.log("error while sending otp", error)
        toast.error('Failed to send otp', {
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
    

<div
  className="d-flex justify-content-center align-items-center"
  style={{
    backgroundImage: "linear-gradient(135deg, #164e63, #0f172a, #164e63)",
    minHeight: "100vh",
    width: "100vw",
    position: "fixed",
    top: 0,
    left: 0
  }}
>
           <Card
    className="p-4 shadow-lg border-0"
    style={{
      width: "400px",
      borderRadius: "20px",
      backgroundImage: "linear-gradient(135deg, #2e2a8c, #41406e)"
    }}
  >
            <Card.Body>
             <h2 className="text-center text-light mb-2">  Forgot Password</h2>
               <p className="text-center text-light mb-4"> Enter your registered email to receive an OTP</p>
              <p className="text-center text-muted ">
               
              </p>

              <Form onSubmit={handleOnSendOTP}>
                <Form.Group className="mb-3">
                   <div className="d-flex align-items-center bg-white" style={{ borderRadius: "12px", overflow: "hidden"}} >
                   <Form.Control
                           type="email"
                           placeholder="Enter Email"
                           value={email}
                           onChange={(e) => setEmail(e.target.value)}
                           className="bg-transparent border-0 text-black"/>
                     </div>
               </Form.Group>

                <Button type="submit" className="w-100 text-white" style={{background: "linear-gradient(135deg, #06b6d4, #3b82f6)",  border: "none", borderRadius: "12px", fontWeight: "600"}}>
                  SEND OTP
                  </Button>
                  <div className="mt-3 text-center"><span style={{ color: "#cbd5e1", cursor: "pointer" }} onClick={()=> navigate("/userLogin")} >
                      Back to Login </span></div>
              </Form>

              {/* <p className="text-center mt-3">
                Didn’t receive an email? <span style={{ color: "#667eea", fontWeight: "bold", cursor: "pointer" }}>Resend</span>
              </p> */}
            </Card.Body>
          </Card>
    </div>
    
  )
}

export default ForgotPassword