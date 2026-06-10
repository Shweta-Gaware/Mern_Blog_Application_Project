import React, {  useContext, useEffect, useState } from 'react'
import SideBar from './SideBar';
import Cookies from 'js-cookie';
import axios from 'axios';
import { viewContext } from './ViewCommentStorage';
import { Button, Card, Col, Form, Modal, Row, Container } from 'react-bootstrap';
import { GrView } from "react-icons/gr";
import { IoMdClose } from "react-icons/io";
import { Context } from './UserCommentsStorage';
import "./LoginUserPosts.css"
import { DeleteSpecificBlogContext } from './DeleteBlog';
import { MdDeleteForever } from "react-icons/md";
import {FaHeart} from "react-icons/fa"
import {UpdateBlogContext} from "./UpdateBlog"
import { FaUserEdit } from "react-icons/fa";

const LoginUserPosts = () => {

    const [token, setToken] = useState('');
    const [userId, setUserId] = useState('');
    const [ownPosts, setOwnPosts] = useState([])


    const [updatePost, setUpdatePost] = useState(false) // to create update blog modal
    const [blogId,setBlogId]=useState("") 

    const [showModal, setShowModal] = useState(false);

    const { handleOnChange, handleOnComment, comment, handleOnDeleteComment } = useContext(Context)   //this is called  from UserCommentsStorage here
    const { viewComments, handleOnviewComments } = useContext(viewContext);  // this is called from ViewCommentsStorage
     const {DeleteSpecificBlog} = useContext(DeleteSpecificBlogContext)
    const {handleOnUpdateBlog, setTitle, setDescription, title, description} = useContext(UpdateBlogContext)   

    // const [refreshKey, setRefreshKey] = useState(0);
             
    
    //           const handleRefresh = () => {
    //             setRefreshKey(prevKey => prevKey + 1);  // Trigger re-render by changing state
    //           };


    const [expandedBlogs, setExpandedBlogs] = useState({}); 

     const handleDeleteUI = (id) => {
    setOwnPosts((prev) => prev.filter((blog) => blog._id !== id));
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

             const handleOnOwnPosts = async() =>{

                const getOwnPosts = await axios.get("http://localhost:5000/api/blog/getOwnPosts", {
                    withCredentials: true,

                    headers:{

                        "Authorization":`Bearer ${token}`

                    }
                })

                console.log("getOwnPostsdata", getOwnPosts.data)
                setOwnPosts( getOwnPosts.data)


             }  

             useEffect(()=>{
              if (token) {
    handleOnOwnPosts();
  }
}, [token])

           
  return (

    <>
    
    <div style={{ display: "flex" }}>
        <SideBar /> {/* Include Sidebar */}
        
        <Container style={{ marginLeft: "250px", padding: "2rem", width: "100%" }}>
          {ownPosts.length === 0 ? (
            <p className="text-center text-muted">No blogs available.</p>
          ) : (
            <Row xs={1} md={2} lg={3} className="g-4">
              {ownPosts.map((item, index) => {
                const { _id, image, title, description, UserLikes, disLikedCount, Comments , userComments} = item;

                const content = expandedBlogs[_id] ? description : description?.slice(0, 50);

                return (
                  <Col key={index}>
                    <Card className="custom-card shadow-lg border-0 rounded">
                      <div className="image-container"  >
                        <Card.Img variant="top" src={image} alt={title} className="card-image" />
                      </div>
                      <Card.Body className="d-flex flex-column">
                        <Card.Title className="text-primary">{title}</Card.Title>
                        <Card.Text className="text-muted">{content}</Card.Text>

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

                        <div className="d-flex justify-content-between align-items-center mt-2">
                          <p className="likes-count">
                            <FaHeart color="red" className="me-1" /> {disLikedCount ?? UserLikes?.length}
                          </p>
                          <p className="comments-count">
                            <GrView className="me-1" /> {userComments?.length || 0} 
                          </p>
                        </div>

                        <Form className="mt-3">
                          <Form.Group>
                            <Form.Control
                              placeholder="Write a comment..."
                              value={comment[_id]}
                              name="comment"
                              onChange={(e)=>handleOnChange(e, _id)}
                              className="comment-input"
                            />
                          </Form.Group>

                          <div className="d-flex justify-content-between align-items-center mt-2">
                            <Button
                              variant="primary"
                              className="btn-sm btn-custom"
                              onClick={() => handleOnComment(_id)}
                            >
                              Add Comment
                            </Button>

                            <Button
                              variant="outline-dark"
                              className="btn-sm icon-button"
                              onClick={() => {
                                handleOnviewComments(_id);
                                setShowModal(true);
                              }}
                            >
                              <GrView />
                            </Button>

                          </div>
                          <div className="d-flex justify-content-between align-items-center mt-2">
                          <Button
                              variant="outline-danger"
                              className="btn-sm icon-button"
                              onClick={() => {DeleteSpecificBlog(_id);  handleDeleteUI(_id);}}
                            >
                              <MdDeleteForever />
                            </Button>

                            <Button
                                                      variant="outline-dark"
                                                      className="d-flex align-items-center"
                                                      onClick={() => {setBlogId(_id);setUpdatePost(true)}}
                                                    >
                                                      <FaUserEdit size={20} />
                                                    </Button>

                          </div>
                        </Form>
                      </Card.Body>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          )}

          {/* Modal for Comments */}
          <Modal show={showModal} onHide={() => setShowModal(false)} centered>
            <Modal.Header closeButton>
              <Modal.Title>Comments</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {viewComments.length > 0 ? (
                viewComments.map((comment, index) => (
                  <div key={index} className="d-flex justify-content-between align-items-center mb-2">
                    <p className="mb-0">{comment.comment}</p>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleOnDeleteComment(comment._id)}
                    >
                      <IoMdClose />
                    </Button>
                  </div>
                ))
              ) : (
                <p className="text-muted">No comments available.</p>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowModal(false)}>
                Close
              </Button>
            </Modal.Footer>
          </Modal>


          {/* Mpdal for updating blog */}

         <Modal show={updatePost} onHide={() => setUpdatePost(false)} centered>
                <Modal.Header closeButton>
                  <Modal.Title>Update Post here...</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Form.Group controlId="blogTitle" className="mb-3">
                      <Form.Label>Blog Title</Form.Label>
                      <Form.Control type="text" placeholder="Enter blog title" name="title" value={title} onChange={(e)=>{setTitle(e.target.value)}} />
                    </Form.Group>
        
                    <Form.Group controlId="blogContent" className="mb-3">
                      <Form.Label>Blog description</Form.Label>
                      <Form.Control as="textarea" rows={4} placeholder="Write your blog content here..."   name="description" value={description} onChange={(e)=>{setDescription(e.target.value)}} />
                    </Form.Group>
        
                    <Button onClick={() =>{handleOnUpdateBlog(blogId) ; setUpdatePost("")}}   variant="primary" className="w-100">
                      Update
                    </Button>
                  </Form>
                </Modal.Body>
              </Modal>
        </Container>
      </div>


    </>
  )
}

export default LoginUserPosts