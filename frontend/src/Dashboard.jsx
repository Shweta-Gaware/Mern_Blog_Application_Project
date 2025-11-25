// Dashboard.js
import React, {   createContext, useContext, useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import axios from 'axios';
import { Button, Card, Col, Form, Modal, Row } from 'react-bootstrap';
import { SlLike, SlDislike } from "react-icons/sl";
import  { Context } from './UserCommentsStorage';
import { GrView } from "react-icons/gr";
import { viewContext } from './ViewCommentStorage';
import { IoMdClose } from "react-icons/io";
import SideBar from './SideBar';  // Import the Sidebar component
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Dashboard = () => {
  const [showData, setShowData] = useState([]);   //get all Blogs
  const [token, setToken] = useState('');
  const [userId, setUserId] = useState('');
  const [showModal, setShowModal] = useState(false);   //create blog modal
 


  const { handleOnChange, handleOnComment, comment, handleOnDeleteComment } = useContext(Context);
  const { viewComments, handleOnviewComments } = useContext(viewContext);
 

  
  const [expandedBlogs, setExpandedBlogs] = useState({}); //  this is foe expand or shrink description provided in the blog
            // const content = expand? description : description.slice(0, 100)

            // console.log("description", description)
          
            console.log("expandedBlogs", expandedBlogs)

                    const toggleExpand = (id) => {
                      setExpandedBlogs((prevState) => ({
                        ...prevState,
                        [id]: !prevState[id], // Toggle expand state for this specific blog
                      }));
                    };



  useEffect(() => {
    const tokenFromCookie = Cookies.get('token');
    if (tokenFromCookie) {
      setToken(tokenFromCookie);
      try {
        const decodedToken = JSON.parse(atob(tokenFromCookie.split('.')[1]));
        setUserId(decodedToken.userId || '');
      } catch (error) {
        console.error('Error decoding token:', error);
      }
    }
  }, []);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/blog/getAllBlogs', {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
        });
        setShowData(response.data || []);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      }
    };


    if (token) fetchBlogs();
  }, [token]);
  

  const getLikes = async (id) => {
    try {

      if(!id){
        console.log("id", id)
      }

      const response = await axios.post(`http://localhost:5000/api/blog/blogLike/${id}`, {}, { 
      
      withCredentials: true, 
      
      headers: { 
        
        Authorization: `Bearer ${token}` } }
      );

      console.log("response", response.data)

      const { likedCount, LikedByUser, disLikedCount } = response.data;

      setShowData((prevData) =>
        prevData.map((post) =>
          post._id === id
            ? { ...post, likedCount, UserLikes: LikedByUser, disLikedCount }
            : post
        )
      );
    } catch (error) {
      console.error('Error fetching likes:', error);
    }
  };

  

  return (
    <>
    <div style={{ display: "flex" }}>
      <SideBar />
      <div style={{ marginLeft: "250px", padding: "2rem" , flexDirection:"row",display:"flex"}}>
        {showData.length === 0 ? (
          <p style={{marginLeft:"300px", marginTop:"300px", color:"red"}}><strong>No blogs available or an error occurred.</strong></p>
        ) : (
          <Row>
            {showData.map((item, index) => {
              const { _id, image, title, description, UserLikes, disLikedCount } = item;
              const isLiked = UserLikes?.includes(userId);
              const isDisLiked = disLikedCount > 0;

              const content = expandedBlogs[_id] ? description : description?.slice(0, 50);

              return (
                <Col md={6} sm={12} lg={4} key={index} className="mb-4">
                  <Card className="shadow-lg rounded border-0 d-flex flex-column">
                    <Card.Img
                      variant="top"
                      src={image}
                      alt={title}
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                    <Card.Body>
                      <Card.Title className="fw-bold">{title}</Card.Title>
                      <Card.Text>{content}</Card.Text>

                      <a
                        href="#!"
                        onClick={() => setExpandedBlogs((prev) => ({
                          ...prev,
                          [_id]: !prev[_id],
                        }))}
                        className="text-primary fw-bold"
                      >
                        {expandedBlogs[_id] ? "Read less..." : "Read more..."}
                      </a>

                      {/* Like & Comment Section */}
                      <div className="d-flex justify-content-between align-items-center mt-3">
                        <Button
                          onClick={() => getLikes(_id)}
                          variant={isLiked ? "success" : "outline-secondary"}
                          className="d-flex align-items-center gap-2"
                        >
                           {isLiked ? <SlLike /> : isDisLiked ? <SlDislike /> : <SlLike />}
                           {disLikedCount ?? UserLikes?.length}

                           </Button>

                        <Button
                          variant="outline-primary"
                          className="d-flex align-items-center"
                          onClick={() => {
                            handleOnviewComments(_id);
                            setShowModal(true);
                          }}
                        >
                          <GrView size={20} />
                        </Button>
                      </div>

                      {/* Comment Input */}
                      <Form className="mt-3">
                        <Form.Control
                          placeholder="Write a comment..."
                          value={comment}
                          name="comment"
                          onChange={handleOnChange}
                        />
                        <Button
                          variant="primary"
                          className="mt-2 w-100"
                          onClick={() =>handleOnComment(_id)}
                        >
                          Add Comment
                        </Button>
                      </Form>
                    </Card.Body>
                  </Card>
                </Col>
              );
            })}
          </Row>
        )}
      </div>

      {/* Comments Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Comments</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {viewComments.length > 0 ? (
            viewComments.map((comment, index) => (
              <div key={index} className="d-flex justify-content-between align-items-center mb-2">
                <p>{comment.comment}</p>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {handleOnDeleteComment(comment._id)}}
                >
                  <IoMdClose />
                </Button>
              </div>
            ))
          ) : (
            <p>No comments available.</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setShowModal(false)}>
            <IoMdClose />
          </Button>
        </Modal.Footer>
      </Modal>

      </div>
   
  
    </>
  );
};


export default Dashboard;
