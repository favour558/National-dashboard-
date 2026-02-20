 import { createContext,useEffect,useState } from "react";
  export const AuthContext = createContext (null)
    export function AuthProvider ({children}) {
        const [user,setUsers] = useState (null);
        const [token,setToken] = useState (null);
        const isAuthenticated = !!token
        //  LOGIN FUNCTION 
        function login (userData) {
             const faketoken = 'fake-token-123'
            setUsers (userData);
            setToken (faketoken)
            localStorage.setItem ('token',faketoken);
            localStorage.setItem ('user',JSON.stringify(userData))
        }
        //   LOGOUT FUNCTION 
        function logout () {
            setToken (null);
            setUsers (null)
            localStorage.removeItem ('token');
            localStorage.removeItem ('user');
        }
            // USING USEEFFECT 
         useEffect (() => {
        const storedToken = localStorage.getItem ('token');
        const storedUser = localStorage.getItem ('user');
         if (storedToken && storedUser) {
         setToken (storedToken);
         setUsers (JSON.parse (storedUser))
         }
         },[])
         return (
     <AuthContext.Provider value={{user,token,login,logout,isAuthenticated}}>{children} </AuthContext.Provider>
   )
    }