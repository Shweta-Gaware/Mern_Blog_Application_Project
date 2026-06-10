import React, { createContext,  useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const DeleteSpecificBlogContext = createContext()

const DeleteBlog = ({children}) => {

    const [token, setToken] = useState('');
    const [userId, setUserId] = useState('');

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


                        const DeleteSpecificBlog = async(id) =>{

                            if(id){
                                console.log("id", id)
                            }

                            if(token){
                                console.log("token", token)
                            }

                            try{

                                
                                const handleonDeleteSpecificBlog = await axios.delete(`http://localhost:5000/api/blog/deleteBlog/${id}`, {
                                    withCredentials: true,  // Make sure this is true
                                    headers: {
                                        "Authorization": `Bearer ${token}`  // Ensure token is correctly passed here
                                    }
                                });

                                
                                console.log("Blog deleted successfully",handleonDeleteSpecificBlog)

                                toast.success("Blog deleted successfully!", {
                                          position: "top-right",
                                          autoClose: 3000,
                                          hideProgressBar: true,
                                          closeOnClick: true,
                                          pauseOnHover: false,
                                          draggable: true,
                                          theme: "colored",
                                        });


                            }catch(error){
                                console.log({message:error})
                                toast.error("Failed to delete blog!", {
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

  return (
    <div>
        <DeleteSpecificBlogContext.Provider value={{DeleteSpecificBlog}}>{children}</DeleteSpecificBlogContext.Provider>
    </div>
  )
}

export default DeleteBlog