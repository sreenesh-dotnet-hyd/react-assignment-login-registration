import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Register from '../components/Register';
import Login from '../components/Login';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [validUsers, setValidUsers] = useState([]);
  const [status, setStatus]=useState(false);
  var Authenticate=(UserId, UserPassword)=>{
      const inputData={"UserId":UserId, "UserPassword":UserPassword};
      validUsers.forEach(userCred=> {
        if(userCred.UserId==inputData.UserId && userCred.UserPassword==inputData.UserPassword){
            setStatus(true);
            console.log("Login sucessful!");
            console.log(inputData);
            return true;
        }else{
          console.log(validUsers);
          window.alert("Incorrect userpassword or id");
          return false;
        }
      });
  }

  var CheckUserIdExists=(UserId)=>{
    
    return validUsers.some(user=>user.UserId===UserId);
  }

  var RegisterUser=(UserId, UserPassword, ConfirmPassword, UserEmail)=>{
    const inputData = {"UserId":UserId, "UserPassword":UserPassword, "UserEmail":UserEmail};
    console.log(JSON.stringify(inputData));
    if(!CheckUserIdExists(UserId)){
    const newValidUsers=[...validUsers,inputData]
    setValidUsers(newValidUsers);
    }else{
      window.alert("User ID Already exists");
    }
  }

  return (
    <div className='app'>
      {isLogin?
      <Login Authenticate={Authenticate} setIsLogin={setIsLogin}/>
      :<Register RegisterUser={RegisterUser} setIsLogin={setIsLogin} />
      }
    </div> 
  )
}

export default App
