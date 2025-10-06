import React, { useState } from 'react'
export const UserContext = React.createContext()
function userContext({children}) {
   const [user, setUser] = useState({
    fullName:{
        fristName:"",
        lastName:""
    },
    email:"",
   })
  return (
    <div>
        <UserContext.Provider value={[user, setUser]}>

        {children}
        </UserContext.Provider>
        </div>
  )
}

export default userContext