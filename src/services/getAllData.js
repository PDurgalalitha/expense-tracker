import { GET, POST } from "./api"
import { allUsers } from "../store/authSlice"
import { apiUrl } from "../utils/url"
export const getAllUsers= async(dispatch)=>{
    
    GET(apiUrl.users)
    .then((res)=>{
        if(res.status >= 200 && res.status<=300){
         console.log("Response",res)
         dispatch(allUsers({users: res?.data}))
        } else {
            console.log("retry")
        }
    })
    .catch((err)=>{
        console.log("Error")
    })  

}

export const checkUser = (navigate, data, users)=>{
    const currentUser = users.filter((item)=>item?.email == data.email && item?.password == data.password)
            console.log("got the user", currentUser)
   
    if (currentUser.length == 1) {
            localStorage.setItem("isLogged", true)
            localStorage.setItem("userDetails", JSON.stringify(currentUser[0]))
            navigate('/home')
            return;
    }   
    return;
}

export const createAccount = async(navigate, data)=>{

    POST(apiUrl.users, {...data, income:'0', savings: '0', budget: '0'})
    .then((res)=>{
        if(res.status >=200 && res.status<=300){
            localStorage.setItem("isLogged", true)
            localStorage.setItem("userDetails", JSON.stringify(data))

            navigate('/home')
            return
        }
    })
    .catch(err=>{

    })
}