import React, { createContext, useEffect, useState } from 'react'
import Cookies from 'js-cookie';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const DeleteAccountContext = createContext()

const DeleteAccount = ({children}) => {

   const navigate = useNavigate()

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


                  const handleOnDeleteAccount = async() =>{
                    try{

                      if(!userId) {
                        console.log("id not found", userId)
                      }

                      if(!token){
                        console.log("token not provided", token)
                      }
                      

                        const getResponse = await axios.delete(`http://localhost:5000/api/user/DeleteAccount`,  {
                          withCredentials: true,
                          headers: { 
                            Authorization: `Bearer ${token}` },
                        }
                      );

                      console.log("Account deleted successfully:", getResponse.data);

                       Cookies.remove("token"); 
                     
                      navigate("/");
                

                    }catch(error){
                        console.log({message:error.message})
                    }
                  }

  return (
    <div>

      <DeleteAccountContext.Provider value={{handleOnDeleteAccount}}>{children}</DeleteAccountContext.Provider>
    </div>
  )
}

export default DeleteAccount;