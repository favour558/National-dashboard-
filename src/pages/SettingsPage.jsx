 import { useAuth } from "../hooks/useAuth";
 import { useForm } from "react-hook-form";
 import {z} from 'zod';
 import { Link } from "react-router-dom";
  import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
  function SettingsPage () {
  const {user,login} = useAuth ()
     
  const schema = z.object ({
    name: z.string().min (3,'Name must be atleast 3 characters'),
    email: z.string().email ('email is required')
  });
    //    EXTRATING REGISTER FROM USEFORM
     const {register,handleSubmit,reset,formState: {errors}} = useForm ({
        resolver: zodResolver (schema)   
     });
      //  SYNC WHEN USER CHANGES
         useEffect (() => {
          if (user) {
            reset ({
              name: user.name,
              email: user.email
            })
          }
         },[user,reset])
            //  LOGIN FUNCTION
          function onLogin (data) {
          login (data)
          }

    return (
        <div className="bg-gray-200 h-full rounded-md max-w-lg p-2 m-5 md:max-w-xl m-auto lg:max-w-2xl rounded-lg p-2 ">
            <header>
                <h1 className="text-lg md:text-center font-bold">Welcome Back {user?.name} </h1>
            </header>
               <form className="flex flex-col gap-1" onSubmit={handleSubmit(onLogin)}>
                 <label className="font-semibold">Name:</label>
                <input className="rounded-md p-1 w-full border-2 border-green-400" {...register ('name')} type="text" />
                  {errors.name && <p className="text-red-600">{errors.name.message} </p>}
                  <label className="font-semibold">Email</label>
                 <input className="rounded-md p-1 w-full border-2 border-green-400" {...register('email')} type="email" />
                   {errors.email && <p className="text-red-600">{errors.email.message} </p>}
                    <button className="w-full text-white bg-green-600 p-1 rounded-md mt-3" type="submit">Submit</button>
               </form>




              <nav className="mt-4">
                   <Link className="w-fit bg-blue-600 rounded-md p-1 text-white" to={'/dashboard'}>Back to Dashboard</Link>
                 </nav>
        </div>
    )
  }
  export default SettingsPage