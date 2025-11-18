import { useState } from "react";

function Register({RegisterUser, setIsLogin}){
    const [UserId, setUserId] = useState("");
        const [UserPassword, setUserPassword]= useState("");
        const [ConfirmPassword, setConfirmPassword]=useState("");
        const [UserEmail, setUserEmail] = useState("");
       
const [errors, setErrors] = useState({
    userId: "",
    userPassword: "",
    confirmPassword: "",
    userEmail: "",
  });


const validateInputs = () => {
    let newErrors = { userId: "", userPassword: "", confirmPassword: "", userEmail: "" };
    let isValid = true;

    if (!UserId.trim()) {
      newErrors.userId = "User Id is required";
      isValid = false;
    }

    if (!UserPassword.trim()) {
      newErrors.userPassword = "Password is required";
      isValid = false;
    } else if (UserPassword.length < 6) {

newErrors.userPassword = "Password must be at least 6 characters";
      isValid = false;
    }

    if (ConfirmPassword !== UserPassword) {
      newErrors.confirmPassword = "Passwords do not match";
      isValid = false;
    }

 if (!UserEmail.trim()) {
      newErrors.userEmail = "Email is required";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(UserEmail)) {
      newErrors.userEmail = "Invalid email format";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

const handleRegister = () => {
    if (validateInputs()) {
      RegisterUser(UserId, UserPassword, ConfirmPassword, UserEmail);
      console.log("Sucessfully registered the user!");
    }
  };


return(<div className="RegisterForm">
  
          <div className="Header">
            <span className="Title">Register</span>
        </div>
        <div className="Form">
            <div className="Form-Row">
                <span className="Label">User Id</span>
                <input className="form-input" onChange={(e)=>{setUserId(e.target.value)}}></input>
                  {errors.userId && <span className="error-text">{errors.userId}</span>}
            </div>
            <div className="Form-Row">
                <span className="Label">User Password</span>
                <input className="form-input" type="password" onChange={(e)=>{setUserPassword(e.target.value)}}></input>
           
 {errors.userPassword && (
            <span className="error-text">{errors.userPassword}</span>
          )}

            </div>
            <div className="Form-Row">
                <span className="Label">Confirm Password</span>
                <input className="form-input" type="password" onChange={(e)=>{setConfirmPassword(e.target.value)}}></input>
          
 {errors.confirmPassword && (
            <span className="error-text">{errors.confirmPassword}</span>
          )}

            </div>
              <div className="Form-Row">
                <span className="Label">User Email</span>
                <input className="form-input" type="email" required onChange={(e)=>{setUserEmail(e.target.value)}}></input>
           
{errors.userEmail && (
            <span className="error-text">{errors.userEmail}</span>
          )}

            </div>
            <button className="form-btn" onClick={()=>handleRegister()}>Register</button>
        <div>
                <span>Already have an Account? <span style={{cursor:"pointer", color:"blue", textDecoration:"underline"}} onClick={()=>setIsLogin(true)}>Login here</span></span>
            </div>
       
        </div>
      
</div>)
}

export default Register