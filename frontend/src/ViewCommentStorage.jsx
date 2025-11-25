
import React, { createContext, useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const viewContext = createContext()


const ViewCommentStorage = ({children}) => {

    const [viewComments , setviewComments ] = useState([])

    const [token, setToken] = useState('');
            const [userId, setUserId] = useState([])
          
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


//view commente
            const handleOnviewComments = async (id) => {

                if (!id) {
                    console.log("Blog id not found in view comment:", id);
                    return;
                }
            
                if (!token) {
                    console.log("Token not available when attempting to view comments.");
                    return;
                }
            
                try {
                    const getResponse = await axios.get( `http://localhost:5000/api/blog/viewblogComments/${id}`,
                        {

                            withCredentials: true,
                            headers: {
                                Authorization: `Bearer ${token}`, // Ensure token is included
                            },
                        }
                    );

                    // const { Comments } = getResponse.data;
                    setviewComments(getResponse.data.Comments); 
                    console.log("getResponse.data", getResponse.data)// Update state with fetched comments
                    toast.success("See comments here!", {
                           position: "top-right",
                           autoClose: 3000,
                           hideProgressBar: true,
                           closeOnClick: true,
                           pauseOnHover: false,
                           draggable: true,
                           theme: "colored",
                         });

                } catch (error) {
                    console.error("Error fetching comments:", error);

                     toast.error("Failed to fetch comments!", {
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
     <viewContext.Provider value={{ viewComments, handleOnviewComments }}>
            {children}
        </viewContext.Provider>

    </div>
  )
}

export default ViewCommentStorage