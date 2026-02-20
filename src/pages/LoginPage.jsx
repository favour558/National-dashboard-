 import {z} from 'zod';
 import { useForm } from 'react-hook-form';
 import { zodResolver } from '@hookform/resolvers/zod';
 import { useAuth } from '../hooks/useAuth';
  import { useNavigate } from 'react-router-dom';
   function LoginPage () {
       const {login,isAuthenticated} = useAuth ();
    // STORING FORM LOGIC IN SCHEMA
   const schema = z.object ({
    email: z.string().email ('Email is required'),
    password: z.string().min (6,'password must be atleast 6 letters')
   });
    //   SUBMIT FUNCTION
     const navigate = useNavigate ();
      function onSubmit (data) {
         login ({
            name: 'Favour',
            email: data.email
         })
         navigate ('/dashboard')
      } 
        //  NAVIGATE FUNCTION
        
          
          
    //    EXTRACTIGN REGISTER FROM USEFORM
    const {register,handleSubmit,formState: {errors}} = useForm ({
        resolver: zodResolver (schema)
    })

    return (
        <div className='max-w-xl bg-gray-200 m-4 rounded md:m-auto'>
           <form className='flex flex-col p-2 gap-2' onSubmit={handleSubmit(onSubmit)}>
             <label className='font-bold'>Email:</label>
              <input className='w-full rounded-md p-1 border-2 border-yellow-200' {...register('email')} type="email" placeholder='Enter email' />
              {errors.email && <p className='text-red-700'>Error: {errors.email.message} </p>}
                 {/* PASSWORD INPUT */}
                  
                  <label className='font-bold'>Password:</label>
              <input className='w-full rounded-md p-1 border-2 border-yellow-200' {...register('password')} type="password" placeholder='Enter password' />
              {errors.password && <p className='text-red-700'>Error: {errors.password.message} </p>}
                <button className='w-full text-white bg-green-600 rounded-md p-1 my-2' type='submit'>Login</button>
           </form>
        </div>
    )
   }
   export default LoginPage