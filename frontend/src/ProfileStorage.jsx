import React, { createContext, useEffect, useState } from "react";
import Cookies from 'js-cookie';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from "react-router-dom";

export const profileConetxt = createContext()



const ProfileStorage = ({children}) => {

  const navigate = useNavigate()

   const [viewUser, setViewUser] = useState(null)  // view user profile set to null it means data has not been available yet at first
    const [token, setToken] = useState('');
      const [userId, setUserId] = useState('');

      const [username, setUsername] = useState("")   //edit name
      const [email, setEmail] = useState("")  //edit email

        const [title, setTitle] = useState("")   //edit name
        const [description, setDescription] = useState("")  //edit email

        const [profilePic, setProfilePic] = useState(null)
        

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
            console.log("viewUser", viewUser); // Add this line to check viewUser
          }, [viewUser]);

 
    //view profile
    const handleonProfile = async() =>{

   try{
    if(!userId) {
      console.log("id not found", userId)
    }

    if(!token){
      console.log("token not found", token)
    }

    const getProfile = await axios.get(`http://localhost:5000/api/user/userProfile/${userId}` ,  { 
      withCredentials: true,

      headers:{
          "Authorization":`Bearer ${token}`
      }
    })

    console.log("getProfile.data", getProfile.data)
    setViewUser(getProfile.data)
    setUsername(getProfile.data.username || "")
    setEmail(getProfile.data.email || "")

  }catch(error){

    console.log({message:error.message})

  }
   }



//edit profile
      const handleOnEditUserProfile  = async() =>{  //userId

        if(!userId){
            console.log("id not found", userId)
        }

        if(!token){
            console.log("token not found", token)
        }

        const getResponse = await axios.put(`http://localhost:5000/api/user/updateUser/${userId}`, {username:username, email:email} , { 
            withCredentials: true,
    
            headers:{
                "Authorization":`Bearer ${token}`
            }
          })
    
          console.log("getUser", getResponse.data)
          setViewUser("getUser", getResponse.data)
          toast.success("Profile edited successfully!", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            theme: "colored",
          });

      }

      // create Blogs
      const handleOnCreateBlog = async() =>{

        try{
  
          if(!token){
            console.log("token not found", token)
        }
  
         const createResponse = await axios.post("http://localhost:5000/api/blog/createBlog" , {title:title, description:description} , {
          withCredentials:true,
          headers:{
  
            "Authorization" : `Bearer ${token}`
          }
         })
  
         console.log("createResponse",createResponse)

          setTimeout(() => navigate('/ownPosts'), 1500);
         toast.success("Blog created successfully!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: false,
          draggable: true,
          theme: "colored",
        });
  
        return res.data;
  
        }catch(error){
  
          console.log({message:error.message})
          toast.error("Failed to create blog!", {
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


      const handleOnUpdateDefaultPic = async() =>{
        try{

        //   if (!profilePic) {
        //     alert("Please select an image!");
        //     return;
        // }
          
        //   if(!token){
        //     console.log("token not found", token)
        // }
        // if(!userId){
        //   console.log(userId, "User id not found")
        // }


        const formData = new FormData();
        formData.append("profilePic", profilePic);

          const response = await axios.put(`http://localhost:5000/api/user/update-profile-pic` , formData, {
            withCredentials:true,
            headers:{
              Authorization: `Bearer ${token}`
            }
          })


          console.log(response.data , "response")
          console.log("Img uploaded success fully")
          setProfilePic(response.data)
          setTimeout(() => navigate('/dashboard'), 1500);
         toast.success("Image uploaded successfully!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: false,
          draggable: true,
          theme: "colored",
        });
  
  

          
        }catch(error){

          console.log("error while uploading default image")
          toast.error("Failed to upload profile pic!", {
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
      
const handleOnPostPic = async()=>{
try{

  const formDataOfPost = new FormData()
  formDataOfPost.append("")

}catch(error){

}
}
    
  return (

    <>
    
    <profileConetxt.Provider value={{viewUser,  handleonProfile, username, setUsername, email, setEmail, handleOnEditUserProfile , title, setTitle, description, setDescription, handleOnCreateBlog, handleOnUpdateDefaultPic, profilePic, setProfilePic }}>
      {children}
    </profileConetxt.Provider>
    </>

  );
};

export default ProfileStorage