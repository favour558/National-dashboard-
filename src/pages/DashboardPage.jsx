 import { useAuth } from "../hooks/useAuth"
  import { Navigate,Link } from "react-router-dom"
  function DashboardPage () {
    //   CONSUMING DATA FROM USEAUTH
   const {user,logout,isAuthenticated} = useAuth();
    //   CONDITIONAL REDIRECT
    if (!user) {
    return <Navigate to={'/login'} replace />
    }
 
 

    return (
        <div className="bg-blue-200 h-full max-w-xl m-6 p-2 rounded-md md: m-auto">
            <header>
                 <h1 className="text-lg font-semibold md:text-center font-bold">Welcome,{user?.name} </h1>
            </header>

             <nav className="flex gap-4 flex-col md:flex-row">
              <Link className="w-fit bg-blue-600 text-white rounded-md p-1 mt-1" to={'/users'}>View UserPage</Link>
              <Link className="w-fit bg-blue-600 text-white rounded-md p-1 mt-1" to={'/logs'}>View LogsPage</Link>
               <Link className="w-fit bg-blue-600 text-white rounded-md p-1 mt-1" to={'/settings'}>View SettingsPage</Link>
             </nav>
               <button className="w-fit bg-green-600 text-white rounded-md p-1 mt-2" onClick={logout}>Logout</button>
        </div>
    )
  }
  export default DashboardPage