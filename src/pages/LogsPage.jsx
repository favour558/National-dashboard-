
 import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router-dom";
   
 function LogsPage () {
    //   SEARCH INPUT
      const [input,setInput] = useState ('');
      
    // FETCHING DATA
   const fetchLogData = async () => {
     const res = await fetch ('https://jsonplaceholder.typicode.com/users');
     if (!res.ok) {
        throw new Error (`HTTP ERROR: Failed try again later ${res.status}`)
     }
     return res.json();
   }
        // CONSUMING USEQUERY DATA
     const {data,error,isLoading} = useQuery ({
        queryKey: ['logs'],
        queryFn: fetchLogData
     });
         const filterName = data?.filter (user => user.name.toLowerCase().includes (input.toLowerCase())) || [];
        // CONDITIONAL RENDERING
     if (isLoading) {
        return <p>Loading...</p>
     }else if (error) {
        return <p>Error: {error.message} </p>
     }
    return (
        <div className="max-w-lg bg-gray-300 rounded-md p-2">

            
                  <input className="rounded-md p-1 w-full border-2 border-green-400 m-2" onChange={(e) => setInput(e.target.value)} type="text" value={input} placeholder="Search..." />
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                        </tr>
                    </thead>
                     <tbody>
                        {filterName.map (user => (
                            <tr key={user.id}>
                                <td>{user.name} </td>
                                <td>{user.email} </td>
                                <td>{user.phone} </td>
                            </tr>
                        ))}
                     </tbody>
                </table>
                  <Link className="w-fit bg-blue-600 rounded-md p-1 text-white" to={'/dashboard'}>Back to Dashboard</Link>
        
        </div>
    )
 }
 export default LogsPage