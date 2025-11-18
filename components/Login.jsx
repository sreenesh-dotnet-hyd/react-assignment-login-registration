import { useState } from "react";

function Login({ Authenticate, setIsLogin }) {
    const [UserId, setUserId] = useState("");
    const [UserPassword, setUserPassword] = useState("");
    const [errors, setErrors] = useState({
        userId: "",
        userPassword: ""
    });

    const validateInputs = () => {
        var userIdError = "";
        var userPasswordError = "";
        var flag = 0;
        if (UserId.trim() === "") {
            userIdError = "User id is empty!";
            flag = 1;
        }
        if (UserPassword.trim() === "") {
            userPasswordError = "User password is empty!";
            flag = 1;
        }
        if (flag === 1) {
            setErrors({ userId: userIdError, userPassword: userPasswordError });
            return false;
        } else {
            return true;
        }
    }

    const handleLogin = () => {
        if (validateInputs()) {
            Authenticate(UserId, UserPassword);
        }else{
            console.log("validation failed!");
        }
    }


    return (<div className="LoginForm">
        <div className="Header">
            <span className="Title">Login</span>
        </div>
        <div className="Form">
            <div className="Form-Row">
                <span className="Label">User Id</span>
                <input className="form-input" onChange={(e) => { setUserId(e.target.value) }}></input>
                {errors.userId!==""?
                <span className="error-text">{errors.userId}</span>
                :null}   
            </div>
         <div className="Form-Row">
                <span className="Label">User Password</span>
                <input className="form-input" type="password" onChange={(e) => { setUserPassword(e.target.value) }}></input>
                    {errors.userPassword!==""?
                <span className="error-text">{errors.userPassword}</span>
                :null}   
            </div>
            <button className="form-btn" onClick={() => handleLogin()}>login</button>
            <div>
                <span>Don't have an Account? <span style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }} onClick={() => setIsLogin(false)}>Register here</span></span>
            </div>

        </div>
    </div>);
}

export default Login;