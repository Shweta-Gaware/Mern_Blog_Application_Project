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
  <div className="d-flex justify-content-center align-items-center vh-100"  style={{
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
              <h2 className="text-center text-light mb-2">
  Reset Password
</h2>

<p className="text-center text-light mb-4">
  Create a new password for your account
</p>

              <Form onSubmit={handleOnResetPassword}>
                <Form.Group className="mb-3">
  <div
    className="d-flex align-items-center bg-white"
    style={{
      borderRadius: "12px",
      overflow: "hidden",
      border: "1px solid #d1d5db"
    }}
  >
    <Form.Control
      type="password"
      placeholder="Enter New Password"
      value={newPassword}
      onChange={(e) => setNewPassword(e.target.value)}
      className="bg-transparent border-0 text-black"
    />
  </div>
</Form.Group>

              <Button
  type="submit"
  className="w-100 text-white"
  style={{
    background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    border: "none",
    borderRadius: "12px",
    fontWeight: "600"
  }}
>
  RESET PASSWORD
</Button>
              </Form>
            </Card.Body>
          </Card>
        
    </div>
  </>
  )
}

export default ResetPassword