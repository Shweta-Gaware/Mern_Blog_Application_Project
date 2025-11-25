import React, { useState } from 'react'
import axios from "axios"
import{ useNavigate} from "react-router-dom"
import { toast } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css';
import { MdEmail } from "react-icons/md";
import { Container, Form, Button, Card, Row, Col } from 'react-bootstrap';
import {  FaLock } from 'react-icons/fa';


const UserLogin = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

const navigate = useNavigate()
    
    const UserLoginForm = async(e) =>{

        e.preventDefault()

        try{

     const response= await axios.post("http://localhost:5000/api/user/login", {email:email, password:password},{
      withCredentials:true
     })
     console.log(response.data);

      
     setTimeout(() => navigate('/dashboard'), 1500);
      toast.success('Login successful!', {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
        theme: 'colored',
    });
      setEmail('');
      setPassword('');

    
            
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
    <>
        <div>
{/*  */}
    <div className="d-flex justify-content-center align-items-center "  style={{ backgroundImage: "linear-gradient(360deg, white, blue)", height: "100vh",position: "absolute",top: 0, left: 0, width: "100vw" }}>
      <Container className="text-center text-white" >
        <h1 className="mb-4">USER LOGIN FORM</h1>
        <Row className="justify-content-center">
        <Col lg={4} md={6} sm={12}>
        <Card className="p-4 shadow-lg text-white" style={{ maxWidth: '500px', margin: 'auto', backgroundImage: "linear-gradient(250deg, blue,indigo, black)" }}>
          <Card.Body >
            <h2 className="mb-4"  style={{ marginLeft:"110px" }}>Sign In</h2>
            <Form onSubmit={UserLoginForm}>
              <Form.Group className="mb-3" controlId="formBasicUsername">
                <div className="d-flex align-items-center border-bottom border-secondary p-2 bg-white">
                  <MdEmail className="text-muted m-3 " />
                  <Form.Control type="email" placeholder="Enter Email" className="bg-transparent border-0 text-black" onChange={(e)=>{setEmail(e.target.value)}} />
                </div>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicPassword">
                <div className="d-flex align-items-center border-bottom border-secondary p-2 bg-white">
                  <FaLock className="text-muted m-3 " />
                  <Form.Control type="password" placeholder=" Enter Password" className="bg-transparent border-0 text-block"  onChange={(e)=>{setPassword(e.target.value)}}  />
                </div>
              </Form.Group>

              <Button variant="info" className="w-100 text-white" type="submit">
                LOGIN
              </Button>
            </Form>
            <div className="mt-3 " style={{marginLeft:"100px", color:"white"}}>
              <a style={{color:"white"}} onClick={()=>{navigate("/forgot-Password")}} >Forgot Password?</a>
            </div>
          </Card.Body>
        </Card>
        </Col>
        </Row>
      </Container>
    </div>
  

    </div>
    </>
  )
}

export default UserLogin