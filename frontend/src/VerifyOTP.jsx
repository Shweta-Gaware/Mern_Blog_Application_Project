import React, { useState } from 'react'
import axios from "axios"
import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import { toast } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css';
import{ useNavigate} from "react-router-dom"

const VerifyOTP = () => {

    const [email, setEmail] = useState("")
    const [otp, setOtp] = useState("")
    
    const navigate = useNavigate()

    const handleOnVerifyOTP = async(e) =>{

      e.preventDefault()
        try{

            const response = await axios.post("http://localhost:5000/api/user/verify-otp", {email:email, otp:otp}, {withCredentials:true})

            console.log("response", response.data)
            
            console.log("Sending OTP verification request:", { otp, email });

            console.log("veryfied otp successfully")
             setTimeout(() => navigate('/reset-password'), 1500);
                          toast.success('veryfied otp successfully!', {
                            position: 'top-right',
                            autoClose: 3000,
                            hideProgressBar: true,
                            closeOnClick: true,
                            pauseOnHover: false,
                            draggable: true,
                            theme: 'colored',
                        });

            setEmail("")
            setOtp("")



        }catch(error){
           console.log("error while verifying Otp", error)

            toast.error('error while verifying Otp', {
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
   <Container className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundImage: "linear-gradient(360deg, white, blue)",   minHeight: "100vh", // Ensures it covers the full viewport height
    width: "100%", // Ensures full width
    display: "flex",
    alignItems: "center",
    justifyContent: "center"}}>
      <Row>
        <Col md={12}>
          <Card
            className="p-4 shadow-lg border-0 text-center"
            style={{
              maxWidth: "400px",
              borderRadius: "15px",
              // background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
            }}
          >
            <Card.Body>
             
              <h3 className="mb-3" style={{ fontWeight: "bold", color: "#333" , marginLeft:"70px"}}>
                Enter OTP
              </h3>
              

              <Form onSubmit={handleOnVerifyOTP}>

                <Form.Group controlId="formEmail">
                                  <Form.Label  style={{ color: "#555" }}>
                                   <strong> Email Address </strong>
                                  </Form.Label>
                                  <Form.Control
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => {setEmail(e.target.value)}}
                                    required
                                    className="p-2 text-center"
                                    style={{
                                      fontWeight: "bold",
                                      borderRadius: "8px",
                                      border: "2px solid #ddd",
                                      boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
                                      transition: "0.3s",
                                    }}
                                    onFocus={(e) => (e.target.style.border = "2px solid #764ba2")}
                                    onBlur={(e) => (e.target.style.border = "2px solid #ddd")}
                                  />
                                </Form.Group>


                           <br />
                                <p className="text-muted"><strong>Enter the 6-digit code sent to your email.</strong></p>

                            <div className="d-flex justify-content-center mb-3">
                   <Form.Control
                      type="text"
                      placeholder='Enter 6 digit otp'
                      value={otp}
                       onChange={(e) => {setOtp(e.target.value)}}
                      className="text-center  p-2"
                      style={{
                        // width: "45px",
                        // height: "50px",
                        // fontSize: "20px",
                        fontWeight: "bold",
                        borderRadius: "8px",
                        border: "2px solid #ddd",
                        boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
                        transition: "0.3s",
                      }}
                      onFocus={(e) => (e.target.style.border = "2px solid #764ba2")}
                      onBlur={(e) => (e.target.style.border = "2px solid #ddd")}
                    />
                  
               </div>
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
                    transition: "0.3s",
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.background = "linear-gradient(135deg, #764ba2, #667eea)")
                  }
                  onMouseOut={(e) =>
                    (e.target.style.background = "linear-gradient(135deg, #667eea, #764ba2)")
                  }
                >
                  Verify OTP
                </Button>

              </Form>
{/* 
              <p className="text-center mt-3">
                Didn’t receive OTP?{" "}
                <span
                  style={{ color: "#667eea", fontWeight: "bold", cursor: "pointer" }}
                >
                  Resend
                </span>
              </p> */}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  </>
  )
}

export default VerifyOTP