import React, { createContext,  useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const UpdateBlogContext = createContext()


const UpdateBlog = ({children}) => {

     const [token, setToken] = useState('');
          const [userId, setUserId] = useState('');

          const [title, setTitle] = useState("")   //edit name
          const [description, setDescription] = useState("")  //edit email 
          
    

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



                    const handleOnUpdateBlog = async(id) =>{

                        try{

                          // if(!id){
                          //   console.log("blog id not found", id)
                          // }
                          // setUpdatePost(true)

                          if(!token){
                            console.log("token not provided", token)
                          }
                          if(!title){
                            console.log("token not provided", title)
                          }
                          if(!description){
                            console.log("token not provided", description)
                          }


                            const UpdateBlog = await axios.put(`http://localhost:5000/api/blog/blogUpdate/${id}`, {title:title, description:description},{

                                withCredentials:true,
                                headers:{

                                    "Authorization": `Bearer ${token}`   
                                }
                            })

                            console.log("Blog updated successfully" , UpdateBlog)
                             toast.success("Blog updated successfully!", {
                                      position: "top-right",
                                      autoClose: 3000,
                                      hideProgressBar: true,
                                      closeOnClick: true,
                                      pauseOnHover: false,
                                      draggable: true,
                                      theme: "colored",
                                    });

                        }catch(error){

                            console.log({mesage:error.message})
                             toast.error("You are not authorised to edit the blog!", {
                                        position: "top-right",
                                        autoClose: 3000,
                                        hideProgressBar: true,
                                        closeOnClick: true,
                                        pauseOnHover: false,
                                        draggable: true,
                                        theme: "colored",
                                      });
                        }}

                        

  return (
    <div>

           <UpdateBlogContext.Provider value={{handleOnUpdateBlog, setTitle, setDescription, title, description }}>{children}</UpdateBlogContext.Provider>

    </div>
  )
}
   
export default UpdateBlog