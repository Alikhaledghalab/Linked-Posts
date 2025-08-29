import * as zod from 'zod'

export const schema= zod.object({
  name: zod.string().nonempty('Name is required')
  .min (3,'Name must be at least 3 characters')
  .max(10,'Name must be max 10 characters'),
  email:zod.string().nonempty ('Email is required')
  .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Email is Invalid'),
  password:zod.string().nonempty('Password is required')
  .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,15}$/, 'Password is Invalid'),
 rePassword:zod.string().nonempty('RePassword is required'),

 dateOfBirth: zod.coerce.date()
  .refine((value) => {
    const userAge = value.getFullYear();
    const now = new Date().getFullYear();
    const diff = now - userAge;
    return diff >= 18;
  }, "You must be 18 years or older"),


   gender:zod.string().nonempty('Gender is required')
  
}).refine((data)=>data.password===data.rePassword, {path:['rePassword'], message:'Password and rePassword doesnt match'});