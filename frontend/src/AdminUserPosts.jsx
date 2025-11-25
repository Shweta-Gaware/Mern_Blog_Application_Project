import React, { useEffect, useState } from 'react'
import Cookies from "js-cookie"
import axios from "axios"
import { Card, Row, Col, Container } from 'react-bootstrap';
import './AdminUserPosts.css';
import AdminNavBar from './AdminNavBar';

const AdminUserPosts = () => {

      const [usersBlogs, setUsersBlogs] = useState([])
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

          useEffect(()=>{

            const fetchUsersBlogs = async () => {
                try {
                  const response = await axios.get('http://localhost:5000/api/admin/viewBlogs', {
                    withCredentials: true,
                    headers: { Authorization: `Bearer ${admintoken}` },
                  });
                  console.log("users data: ",response.data.blog || [])
                  setUsersBlogs(response.data.blog || []);
                } catch (error) {
                  console.error('Error fetching users data:', error);
                }
              };

              if(admintoken) fetchUsersBlogs();
            }, [admintoken]);
        

    

    

  return (
    <>

    <div>
      <AdminNavBar/>
    </div>
    <Container className="mt-4">
      <Row xs={1} md={2} lg={3} className="g-4">
        {usersBlogs.map((i, index) => {
          const { _id, author, image, title, description, UserLikes, disLikedCount, Comments, userComments } = i;

          const username = author.username

          console.log("username", username)
          console.log("Comments", userComments)

          return (
            <Col key={index}>
              <Card className="custom-card shadow-lg border-0 rounded">
                <Card.Img
                  variant="top"
                  src={image}
                  alt="Post Image"
                  className="card-image"
                />
                <Card.Body>
                <Card.Subtitle className="card-subtitle text-muted mb-3">
                    User Name: {username}
                  </Card.Subtitle>
                  <Card.Title className="card-title">{title}</Card.Title>
                  <Card.Text className="card-description">{description}</Card.Text>
                  <Card.Text>
                    <strong>Likes Count:</strong> {disLikedCount ?? UserLikes?.length}
                  </Card.Text>
                  <Card.Text>
                    <strong>Comments:</strong> {userComments?.length || 0}
                  </Card.Text>
                  {/* <Button variant="primary" className="btn-custom">
                    View Post
                  </Button> */}
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </Container>
    </>
  )
}

export default AdminUserPosts