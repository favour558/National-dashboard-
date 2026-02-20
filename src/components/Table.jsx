import { tr } from "zod/locales"

 
 function Table ({data}) {


    return (
        <div>
           <table>
              <thead>
                  <tr>
                    <th>Name</th>
                     <th>Email</th>
                     <th>Phone</th>
                  </tr>
              </thead>
                  <tbody>
                     {data.map (user => (
                        <tr key={user.id}>
                            <td>{user.name} </td>
                             <td>{user.email} </td>
                              <td>{user.phone} </td>
                        </tr>
                     ))}
                  </tbody>
                  
           </table>
              {data.length === 0 && <p>No users found</p>}

        </div>
    )
 }
 export default Table