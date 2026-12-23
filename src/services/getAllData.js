import { GET, POST } from "./api"
import { allUsers } from "../store/authSlice"
import { apiUrl } from "../utils/url"
export const getAllUsers= async(dispatch)=>{
    
    GET(apiUrl.users)
    .then((res)=>{
        if(res?.data?.length > 0){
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

export const checkUser = (navigate, data, users, setValidUser)=>{
    const currentUser = users.filter((item)=>item?.email == data.email && item?.password == data.password)
            console.log("got the user", currentUser, currentUser.length)
   
    if (currentUser.length == 1) {
            localStorage.setItem("isLogged", true)
            localStorage.setItem("userDetails", JSON.stringify(currentUser[0]))
            console.log("Navigating to home...");
            navigate('/home')
    }   
    else {
        setValidUser('user not found. Please enter valid details')
    }
}

export const createAccount = async(navigate, data, setValidUser)=>{

    POST(apiUrl.users, {...data, savingsPercentage:'0', expensePercentage: '0', others: '0'})
    .then((res)=>{
        if(res.status >=200 && res.status<=300){
            localStorage.setItem("isLogged", true)
            localStorage.setItem("userDetails", JSON.stringify(data))
            setValidUser('Account created successfully')
            navigate('/')
            
        } 
        else{
            setValidUser('Account not created. Please try again')

        }
    })
    .catch(err=>{
            setValidUser('Account not created. Please try again')
    })
}