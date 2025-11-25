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
          setTimeout(() => navigate('/verify-OTP'), 1500);
              toast.success('OTP sent successful!', {
                position: 'top-right',
                autoClose: 3000,
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: false,
                draggable: true,
                theme: 'colored',
            });
        setEmail("")
         console.log("OTP sent successfully")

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
    

<Container className="d-flex justify-content-center align-items-center"  style={{ backgroundImage: "linear-gradient(360deg, white, blue)",   minHeight: "100vh", // Ensures it covers the full viewport height
    width: "100%", // Ensures full width
    display: "flex",
    alignItems: "center",
    justifyContent: "center",}}>
      <Row>
        <Col md={12}>
          <Card
            className="p-4 shadow-lg border-0"
            style={{
              maxWidth: "400px",
              borderRadius: "15px",
            
            }}
          >
            <Card.Body>
              <h3 className="text-center mb-3" style={{ fontWeight: "bold", color: "#333" }}>
                Verify Your Email
              </h3>
              <p className="text-center text-muted ">
                <strong>Enter your registered email to receive a verification code.</strong>
              </p>

              <Form onSubmit={handleOnSendOTP}>
                <Form.Group controlId="formEmail">
                  <Form.Label className="fw-semibold" style={{ color: "#555" }}>
                    Email Address
                  </Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => {setEmail(e.target.value)}}
                    required
                    className="p-2"
                    style={{
                      borderRadius: "8px",
                      border: "2px solid #ddd",
                      boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
                      transition: "0.3s",
                    }}
                    onFocus={(e) => (e.target.style.border = "2px solid #764ba2")}
                    onBlur={(e) => (e.target.style.border = "2px solid #ddd")}
                  />
                </Form.Group>

                <Button
                  type="submit"
                  className="w-100 mt-3 text-white"
                  style={{
                    background: "linear-gradient(135deg, #667eea, #764ba2)",
                    border: "none",
                    padding: "12px",
                    borderRadius: "8px",
                    fontSize: "16px",
                    fontWeight: "bold",
                    boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
                  }}
                >
                  Send OTP
                </Button>
              </Form>

              {/* <p className="text-center mt-3">
                Didn’t receive an email? <span style={{ color: "#667eea", fontWeight: "bold", cursor: "pointer" }}>Resend</span>
              </p> */}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
    
  )
}

export default ForgotPassword