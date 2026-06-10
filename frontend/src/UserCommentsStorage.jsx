import React, { createContext, useEffect, useState } from 'react'
import Cookies from 'js-cookie';
import axios from 'axios';

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const Context = createContext()

function UserCommentsStorage({ children }) {


        
        const [token, setToken] = useState('');
        const [userId, setUserId] = useState([])
        const [comment, setComment] = useState({})   //
      
        
        useEffect(() => {
            const tokenFromCookie = Cookies.get('token');  // Get the token from cookies
            console.log('Token from cookies:', tokenFromCookie);
            setToken(tokenFromCookie);  // Set the token in the state
    
            // Optionally, decode the token to get userId (if token contains it)
            if (tokenFromCookie) {
                const decodedToken = JSON.parse(atob(tokenFromCookie.split('.')[1])); // Decoding the token
                setUserId(decodedToken.userId);  // Assuming token has userId
            }
         
        }, []);
        
 const handleOnChange = (e, blogId) => {
  const { value } = e.target;

   setComment((prev) => ({
    ...prev,
    [blogId]: value,
  }));
};
 
      


      //get comment
                        const handleOnComment = async(id) =>{
      
                          try{
      
                              if(!id){
                                  console.log("Blog id not found", id)
                                  return
                               }
      
                               if(!token){
                                  console.log("token not provided")
                                  return
                               }
      
                              

                             if (!comment[id]) {
  console.log("comment not provided");
  return;
}
      
                           const getCommentResponse = await axios.post(`http://localhost:5000/api/blog/blogComment/${id}`, {comment:comment[id]}, {
                               withCredentials: true,
                                   headers:{
                                     "Authorization" :   `Bearer ${token}`,
                                       }
                                   })
      
                                   console.log("comment", getCommentResponse.data)
                                    toast.success("Comment added successfully!", {
                                             position: "top-right",
                                             autoClose: 3000,
                                             hideProgressBar: true,
                                             closeOnClick: true,
                                             pauseOnHover: false,
                                             draggable: true,
                                             theme: "colored",
                                           });

                                           setComment((prev) => ({
                                               ...prev,
                                                  [id]: "",
                                              }));


      
                                 
      
                          }catch(error){
      
                              console.log( "error while fetching comments", error)
                               toast.error("Failed to post comment!", {
                                          position: "top-right",
                                          autoClose: 3000,
                                          hideProgressBar: true,
                                          closeOnClick: true,
                                          pauseOnHover: false,
                                          draggable: true,
                                          theme: "colored",
                                        });
                          }
      
                        }


      
                  //delete comment 
                        const handleOnDeleteComment = async (commentId) => {
                          try {
                            if (!token) 
                              return console.error('Token not found');
                      
                            if (!commentId)
                               return console.error('Comment ID is not provided.');
                      
                            const response = await axios.delete(`http://localhost:5000/api/blog/deleteComment/${commentId}`,
                              {
                                withCredentials: true,
                                headers: { 
                                  Authorization: `Bearer ${token}` },
                              }
                            );


                            //viewComments madhye all comment array we get but we want to display only comments so 
      // handleOnviewComments(viewComments.filter((c) => c._id !== commentId));

      // handleOnviewComments();
                            console.log('Comment deleted successfully:', response.data);
                             toast.success("Comment deleted successfully!", {
                                        position: "top-right",
                                        autoClose: 3000,
                                        hideProgressBar: true,
                                        closeOnClick: true,
                                        pauseOnHover: false,
                                        draggable: true,
                                        theme: "colored",
                                      });

                          } catch (error) {
                            console.error('You are not authorized to delete this comment:', error.message);
                             toast.error("You are not authorized to delete this comment!", {
                                        position: "top-right",
                                        autoClose: 3000,
                                        hideProgressBar: true,
                                        closeOnClick: true,
                                        pauseOnHover: false,
                                        draggable: true,
                                        theme: "colored",
                                      });
                          }
                        };            
      
        
  return (
    <div>
     <Context.Provider value={{
     handleOnDeleteComment,
        handleOnChange,
        handleOnComment,
        comment,
         }}>{children}</Context.Provider>
    </div>
  )
}

export default UserCommentsStorage