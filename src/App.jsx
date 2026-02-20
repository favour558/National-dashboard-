 import LoginPage from "./pages/LoginPage";
 import DashboardPage from "./pages/DashboardPage";
 import UsersPage from "./pages/UsersPage";
 import LogsPage from "./pages/LogsPage";
 import SettingsPage from "./pages/SettingsPage";
  import ProtectedRoute from "./pages/ProtectedRoute";
  import { Link,Navigate,Route,Routes} from "react-router-dom";
  
  

function App() {
 
  return (
    <> 
      <Routes>
         <Route path="/" element = {<Navigate to={'/login'} replace />} />
          <Route path="/login" element = {<LoginPage />} />
            
            <Route element = {<ProtectedRoute />}>
             <Route path="/dashboard" element = {<DashboardPage />} />
             <Route path="/logs" element = {<LogsPage />} />
              <Route path="/users" element = {<UsersPage />} />
              <Route path="/settings" element = {<SettingsPage />} />
            </Route>
      </Routes>
      
    </>
  )
}

export default App
