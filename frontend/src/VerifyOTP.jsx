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
   <div className="d-flex justify-content-center align-items-center vh-100" 
    style={{
    backgroundImage: "linear-gradient(135deg, #164e63, #0f172a, #164e63)",
    minHeight: "100vh",
    width: "100vw",
    position: "fixed",
    top: 0,
    left: 0
  }}>
     
          <Card
             className="p-4 shadow-lg border-0"
    style={{
      width: "400px",
      borderRadius: "20px",
      backgroundImage: "linear-gradient(135deg, #2e2a8c, #41406e)"
    }}
          >
            <Card.Body>
             
              <h2 className="text-center mb-2 text-light">Verify OTP</h2>
              <p className="text-center text-light mb-4">
                         Enter the OTP sent to your email
                 </p>
              

              <Form onSubmit={handleOnVerifyOTP}>

                 <Form.Group className="mb-3">
            <div
              className="d-flex align-items-center bg-white"
              style={{
                borderRadius: "12px",
                overflow: "hidden",
              }}
            >
              <Form.Control
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-0 text-black text-center"
              />
            </div>
          </Form.Group>

         <Form.Group className="mb-3">
            <div
              className="d-flex align-items-center bg-white"
              style={{
                borderRadius: "12px",
                overflow: "hidden",
              }}
            >
              <Form.Control
                type="text"
                placeholder="Enter 6 Digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="bg-transparent border-0 text-black text-center"
                maxLength={6}
              />
            </div>
          </Form.Group>
               
                <Button
            type="submit"
            className="w-100 text-white"
            style={{
              background:
                "linear-gradient(135deg, #06b6d4, #3b82f6)",
              border: "none",
              borderRadius: "12px",
              fontWeight: "600",
            }}
          >
            VERIFY OTP
          </Button>

          <div className="mt-3 text-center">
            <span
              style={{
                color: "#cbd5e1",
                cursor: "pointer",
              }}
              onClick={() => navigate("/forgot-Password")}
            >
              Back
            </span>
          </div>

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
       
    </div>
  </>
  )
}

export default VerifyOTP