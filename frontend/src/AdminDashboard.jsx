import React, { useEffect, useState } from 'react'
import Cookies from 'js-cookie';
import axios from 'axios';
import { Card, Row, Col } from 'react-bootstrap'; // Import Card, Row, Col from react-bootstrap
import AdminNavBar from './AdminNavBar';

const AdminDashboard = () => {

    const [ userdata, setUserdata] = useState([])
    const[admintoken, setAdmintoken] = useState("")
    const [adminUserId, setAdminUserId] = useState("")


     useEffect(() => {
        const admintokenFromCookie = Cookies.get('admintoken');
        console.log("admintokenFromCookie from dashboard", admintokenFromCookie)
        if (admintokenFromCookie) {
            setAdmintoken(admintokenFromCookie);
          try {
            const decodedToken = JSON.parse(atob(admintokenFromCookie.split('.')[1]));
            setAdminUserId(decodedToken.userId || '');
          } catch (error) {
            console.error('Error decoding token:', error);
          }
        }
      }, []);
    
      useEffect(() => {
        const fetchUsers = async () => {
          try {
            const response = await axios.get('http://localhost:5000/api/admin/viewUsers', {
              withCredentials: true,
              headers: { Authorization: `Bearer ${admintoken}` },
            });
            console.log("users data: ",response.data || [])
            setUserdata(response.data || []);
          } catch (error) {
            console.error('Error fetching users data:', error);
          }
        };
    
    
        if (admintoken) fetchUsers();
      }, [admintoken]);
  return (

    <>
    <div><AdminNavBar/></div>
    <div>
    <Row xs={1} md={2} lg={3} className="g-4">
        {userdata.map((user, index) => {
            const { _id, profilePic, username, email } = user;
            return (
                <Col key={index}>
                    <Card className="shadow-sm border-light rounded">
                      <div className="d-flex justify-content-center">
                       <Card.Img  variant="top" src={profilePic} alt="Profile" 
                         style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '50%' }} 
                         />
                           </div><Card.Body>
                            <Card.Title>{username}</Card.Title>
                            <Card.Subtitle className="mb-2 text-muted"><strong>Email ID: </strong>{email}</Card.Subtitle>
                            <Card.Text>
                                <strong>User ID:</strong> {_id}
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            );
        })}
    </Row>
</div>
                    
    
    </>
  )
}

export default AdminDashboard