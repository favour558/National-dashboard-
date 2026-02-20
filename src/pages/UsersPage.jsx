 import { useQuery } from "@tanstack/react-query"
  import { useState } from "react";
  import Table from "../components/Table";
  import { Link } from "react-router-dom";
 function UsersPage () {
    // INPUT STATE
    const [input,setInput] = useState ('');
    //  FETCHING DATA FROM API
  const fetchData = async () => {
    const res = await fetch ('https://jsonplaceholder.typicode.com/users');
     if (!res.ok) {
        throw new Error (`HTTP Failed: ${res.status}`)
     }
     return res.json ();
  };
    //    CONSUMING USEQURY DATA
     const {data,error,isLoading} = useQuery ({
        queryKey: ['users'],
        queryFn: fetchData
     });
      const filteredData = data?.filter (user => user.name.toLowerCase().includes(input.toLowerCase())) || [];

    //    HANDLING LOADING AND ERRORS
      if (isLoading) {
        return <p>Loading...</p>
      } else if (error) {
        return <p className="text-red-500">Errors: {error.message} </p>
      }

    return (
        <div className="bg-gray-200 max-w-lg p-3 rounded-md">
        <input  className="rounded-md p-1 w-full border-2 border-green-400 m-2" onChange={(event) => setInput(event.target.value)} type="text" placeholder="Search..." />
          <Table data = {filteredData} />
          <Link className="w-fit bg-blue-600 rounded-md p-1 text-white" to={'/dashboard'}>Back to Dashboard</Link>
        </div>
    )
 }
 export default UsersPage