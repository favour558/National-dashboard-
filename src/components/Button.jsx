
 function Button ({type = 'button',label,onClick,children}) {


    return (
        <div>
           <button type = {type} onClick = {onClick}> 
            {children || label}
           </button>
        </div>
    )
 }
 export default Button;