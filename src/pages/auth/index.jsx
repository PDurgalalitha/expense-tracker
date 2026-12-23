import { useDispatch , useSelector } from "react-redux";
import { Card } from '@mui/material';
import styles from './index.module.css';
import { useEffect, useState } from 'react';
import { getAllUsers, checkUser, createAccount } from '../../services/getAllData';
import { useNavigate } from "react-router-dom";
import { validateField } from "../../utils/formValidation";
import { CommonButton } from '../../commonComponents/Button'; 
import Header from "../../commonComponents/header";


export default function Auth(){
    const dispatch = useDispatch();
    const navigate= useNavigate()
    const users = useSelector((state) => state.auth.users);
    const [type, setType]=useState('login')
    const [data, setData] = useState({})
    const [isLoading, setLoading] = useState(false)
    const [fieldErrors, setFieldErrors] = useState({})
    const [isValidUser, setValidUser] = useState('')
    const handleChange=(e, field)=>{
        e.preventDefault()
        setData((prev)=> ({...prev, [field]: e.target.value}))
    }
    const handleBlur = (field) => {
        const errorMsg = validateField(field, data[field]);
        if (!errorMsg) {
            setFieldErrors((prev) => {
            const { [field]: _, ...rest } = prev; 
                return rest;
            });
            return; 
        }
        setFieldErrors((prev) => ({ ...prev, [field]: errorMsg }));
    };
        console.log('onblurr', fieldErrors)

    useEffect(()=>{
        getAllUsers(dispatch)
    }, [])

    const handleSubmit=(e)=>{
        e.preventDefault()
        if(Object.keys(fieldErrors).length == 0){
            setLoading(true)
            if(type=='login'){
                checkUser(navigate, data, users, setValidUser)
                return;
            } else{
                    createAccount(navigate, data, setValidUser)
            }
        }
        setLoading(false)
    }

    
    return (
        <div  className={styles.container}>
        <Header open={false} handleDrawerOpen={()=>{}} isShowIcon={false}/>
        <Card variant="outlined" sx={{ width: 360,maxWidth: 360, height: 500, backgroundColor: '#6A795D'}}>
            <div className={styles.cardContainer}>
                <h5 className={styles.header}>{type === 'login' ? 'Login' : 'Create an account'}</h5>
                <form className={styles.formContainer}>
                   
                   <div className={styles.formFields}>
                  { type=='register' &&
                            <>
                            <label className={styles.label}>First Name</label>
                            <input type='text' className={styles.inputField} value={ data['firstName'] || ''} onChange={(e)=> handleChange(e, 'firstName')} onBlur={()=> handleBlur('firstName')}/>
                            {fieldErrors?.firstName && (
                                <span className={styles.errorTextStyle}>{fieldErrors.firstName}</span>
                            )}
                            </>
                        }
                        { type=='register' &&
                            <>
                            <label className={styles.label}>Last Name</label>
                            <input type='text' className={styles.inputField} value={data['lastName'] || ''} onChange={(e)=> handleChange(e, 'lastName')} onBlur={()=> handleBlur('lastName')}/>
                            {fieldErrors?.lastName && (
                                <span className={styles.errorTextStyle}>{fieldErrors.lastName}</span>
                            )}
                             </>
                        }
                    <label className={styles.label}>Email</label>
                    <input type='mail' className={styles.inputField} value={ data['email'] || ''} onChange={(e)=> handleChange(e, 'email')} onBlur={()=>handleBlur('email')}/>
                    {fieldErrors?.email && (
                        <span className={styles.errorTextStyle}>{fieldErrors.email}</span>
                    )}
                    <label className={styles.label}>Password</label>
                    <input type='password' className={styles.inputField} value={data['password'] || ''} onChange={(e)=> handleChange(e, 'password')} onBlur={()=>handleBlur('password')}/>
                    {fieldErrors?.password && (
                        <span className={styles.errorTextStyle}>{fieldErrors.password}</span>
                    )}
                    </div>
                    <div className={styles.actions}>
                    <CommonButton
                        color = '#fff'
                        size = 'medium'
                        loading = {isLoading}
                        disabled = {isLoading}
                        fullWidth = {false}
                        type = 'submit'
                        className={styles.button}
                        onClick={handleSubmit}
                    > submit    
                    </CommonButton>
                    
                        <span className={styles.errorTextStyle}>{isValidUser}</span>
                    
                    {   
                    type == 'login'? 
                    <p className={styles.info}>Don't have an account ? <span onClick={()=> {
                        setType('register')
                        setValidUser('')
                        setData({})
                    }} className={styles.link}>Create account</span></p>
                        :
                    <p className={styles.info}>Already have an account ? <span onClick={()=> {
                        setType('login')
                        setValidUser('')
                        setData({})
                    }} className={styles.link}>Login</span></p>
                }
                </div>
                </form>
             </div>
        </Card>
        </div>
    )
}