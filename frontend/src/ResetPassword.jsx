import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import Cookies from 'js-cookie';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import{ useNavigate} from "react-router-dom"

const ResetPassword = () => {

    const [newPassword, setNewPassword] = useState("")
    const [otpToken, setOtpToken] = useState("")
    const [emailId, setEmailId] = useState("")

    const navigate = useNavigate()

    useEffect(() => {
        const otpTokenFromCookie = Cookies.get('otpToken');
        if (otpTokenFromCookie) {
            setOtpToken(otpTokenFromCookie);
            console.log("otpTokenFromCookie", otpTokenFromCookie)
          try {
            const otpDecodedToken = JSON.parse(atob(otpTokenFromCookie.split('.')[1]));
            setEmailId(otpDecodedToken.emailId || '');
          } catch (error) {
            console.error('Error decoding token:', error);
          }
        }
      }, []);

    const handleOnResetPassword = (e) =>{

        e.preventDefault()

       try{
        const response = axios.post("http://localhost:5000/api/user/reset-password", {newPassword:newPassword}, {

          withCredentials: true,
        headers: { Authorization: `Bearer ${otpToken}` },
      });

      setNewPassword("response", response.data)

      console.log("newPassword", newPassword)

       setTimeout(() => navigate('/userLogin'), 1500);
            toast.success('Password reset successful!', {
              position: 'top-right',
              autoClose: 3000,
              hideProgressBar: true,
              closeOnClick: true,
              pauseOnHover: false,
              draggable: true,
              theme: 'colored',
          });

       }catch(error){

        console.log(error, "error while resetting the new password")
         toast.error('Failed to reset the new password.', {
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
  //   <div> 
  //     <Container className="mt-5">
  //   <Row className="justify-content-md-center">
  //     <Col md={6}>
  //       <h3 className="text-center">RESET PASSWORD Form</h3>
  //       <Form onSubmit={handleOnResetPassword}>
  //         {/* Email Field */}
  //         <Form.Group className="mb-3" controlId="formEmail">
  //           <Form.Label>Email address</Form.Label>
  //           <Form.Control
  //             type="password"
  //             placeholder="Enter new password"
  //             value={newPassword}
  //             onChange={(e) => {setNewPassword(e.target.value)}}
  //             required
  //           />
  //         </Form.Group>

  //         {/* Submit Button */}
  //         <Button variant="primary" type="submit" className="w-100">
  //           reset password
  //         </Button>
  //       </Form>
  //     </Col>
  //   </Row>
  // </Container>
  // </div>

  <>
  <Container className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundImage: "linear-gradient(360deg, white, blue)",   minHeight: "100vh", // Ensures it covers the full viewport height
    width: "100%", // Ensures full width
    display: "flex",
    alignItems: "center",
    justifyContent: "center"}}>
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
                  Reset Password
              </h3>
              <p className="text-center text-muted ">
                <strong> Create a new password for your account.</strong>
              </p>

              <Form onSubmit={handleOnResetPassword}>
                <Form.Group controlId="formEmail">
                  <Form.Label  style={{ color: "#555" }}>
                    New Password
                  </Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your new password"
                    value={newPassword}
                    onChange={(e) => {setNewPassword(e.target.value)}}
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
                    Reset Password
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  </>
  )
}

export default ResetPassword