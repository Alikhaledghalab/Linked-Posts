import React, { useContext, useState } from 'react'
import {Button, Input, Select, SelectItem} from "@heroui/react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { sendLoginData } from '../Services/authServices';
import { span } from 'framer-motion/client';
import { Link, useNavigate } from 'react-router-dom';
import { schema } from '../Schema/LoginSchema';
import { AuthContext } from '../Context/AuthContext';



export default function Login() {

  const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState(null);

  const {handleSubmit, register, formState:{errors, touchedFields}}= useForm({
    defaultValues:{
    email:"",
    password:"",
    },
    resolver: zodResolver(schema),
    mode:'onBlur',
    reValidateMode:'onBlur'
    
  })

  const navigate = useNavigate();

  const{setIsLoggedIn} = useContext(AuthContext)

async function signUp(userData){
  setLoading(true);
const response = await sendLoginData(userData)
if (response.message){
  localStorage.setItem('token', response.token);
  setIsLoggedIn(response.token);
  navigate('/');

} else{
  setApiError(response.error)
}
setLoading(false);
  

}

  return <>
  <div className="bg-white rounded-2xl shadow-2xl py-10 px-6 min-w-md ">
    <h1 className='text-2xl mb-4 text-center'>Login Now</h1>
    <form onSubmit={handleSubmit (signUp)} className='flex flex-col gap-4 '>
      <Input isInvalid={Boolean (errors.email && touchedFields.email)} errorMessage={errors.email?.message}  variant='bordered' label="Email" {...register('email')} type="email" />
      <Input isInvalid={Boolean (errors.password && touchedFields.password)} errorMessage={errors.password?.message} variant='bordered' label="Password"  {...register('password')} type="password" />
  
      <Button isLoading={loading} type="submit">Login </Button>
      <div> Don't Have An Account? <Link to={'/register'} className='text-blue-700'>Sign Up</Link></div>
      {apiError && <span className='text-center text-danger-500'> {apiError}</span> }
     </form>
  </div>
  </>
}
