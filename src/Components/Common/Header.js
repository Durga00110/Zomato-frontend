import React from 'react'
import Modal from 'react-modal'
import { useState,useEffect} from 'react'
import FacebookLogin from 'react-facebook-login'
import GoogleLogin from 'react-google-login';
import axios from 'axios'
import {Link} from 'react-router-dom' 
import '../../Custom/HEADER.css'
import '../../Custom/Modal.css'
import {ToastContainer,toast} from "react-toastify"
import 'react-toastify/dist/ReactToastify.css';



export default function Header() {
  //--------------------------------------------------USE-STATE-HOOKS---------------------------------------------
const [isLoginmodalopen, setisLoginmodalopen] = useState(false)
const [createaccount,setcreateaccount]=useState(false)
const [Isloggedin, setisloggedin] = useState(window.localStorage.getItem("Isloggedin"))


//--------------------------------------------------CREATE AN ACCOUNT------------------------------------------------
const [userRegistration, setUserRegistration] = useState({
  fullname : "",
  email : "",
  phone : "",
  password : "",
  conformPassword : ""
})

//---------------------------------------------------LOGIN HOOK -----------------------------------------------------
const [login, setlogin] = useState({
  email : "",
  password : ""
})
//------------------------------------------Create An ACCOUNT button fetch------------------------------------------
const handleInput = (e)=>{
  const handledata = {...userRegistration}
  handledata[e.target.name]= e.target.value
  setUserRegistration(handledata)
  // console.log(handledata);
 }

//---------------------------------- Create an Account - mongodb - handlefunctions-----------------------------------
const handleSubmit = (e)=>{
   e.preventDefault()
   if(userRegistration.password===userRegistration.conformPassword){
   axios.post('https://zomato-server-mdurgarao.herokuapp.com/register/signup',{
    fullname : userRegistration.fullname,
    email : userRegistration.email,
    phone : userRegistration.phone,
    password : userRegistration.password,
    conformPassword : userRegistration.conformPassword,
   })
   .then(res=>{toast.success("User registration sucess!!",
   {theme:"colored",position: toast.POSITION.TOP_CENTER},res.data);setcreateaccount(false)})
  }
  else{
    toast.error("Both password and Re-Password must same. Try again..!!",
    {theme:"colored",position: toast.POSITION.TOP_CENTER})
  }
}

 //-----------------------------------------------------Login - Button----------------------------------------------
 const loginInput = (e)=>{
  const inputdata = {...login}
  inputdata[e.target.name]= e.target.value
  setlogin(inputdata)
  // console.log(inputdata);
 }
 //-------------------------------------------------- Login -config-fetch -----------------------------------------
 const handlelogin =(e)=>{
   e.preventDefault()
   axios.post('https://zomato-server-mdurgarao.herokuapp.com/register/login',{ 
    email : login.email,
    password : login.password
   })
   .then(res=>
    {toast.success("LOGIN SUCESSFULLY !!!",{theme:"colored",position: toast.POSITION.TOP_CENTER},res.data); 
    setisloggedin(true);
    setisLoginmodalopen(false);
    window.localStorage.setItem("Isloggedin",true)
  })
   .catch(error=>{toast.error("Your Email and password is not correct !!!",
   {theme:"colored",position: toast.POSITION.TOP_CENTER},error);setisLoginmodalopen(true)})
 }

 //----------------------------------------------Facebook Login----------------------------------------------------- 
 const responseFacebook = (response) => {
  console.log("Login Sucess",response);
 }
 const componentClicked =(data)=>{
  console.warn(data);
}

//------------------------------------------------------Gmail Login-------------------------------------------------
const responseGoogle =(res)=>{
  console.log("login sucess",res.profileObj);
}
const responsefailGoogle =(res)=>{
 console.log(res);
}

//-------------------------------------------------------LOGOUT RESPONSE-------------------------------------------
const Logout = ()=>{
  setisloggedin(false)
  window.localStorage.removeItem("Isloggedin")
  toast.success('logout Sucessfully !!',{theme:"colored",position: toast.POSITION.TOP_CENTER})
}
//-----------store data in local storage so my page should be in logged in untill i click on logged out------------



//------------------------------axios for get username(FOR SHOW USERNAME IN LOGOUT HEADER)---------------------------
useEffect(() => {
  fetch('http://localhost:8000/register/loginname',{method:'GET'})
  .then(res=>res.json())
  .then(data=>console.log(data.data))
}, [])

//-------------------------------------------------------RETURN-PART-------------------------------------------------
  return ( <>    
           { !Isloggedin ? <div className="detailsheader">
            <div className="detailslogo">
            <span><Link to='/'><h2>e!</h2></Link></span>
            </div>
            <div className="detailsnavigation">
            <div  className="detailslogin" onClick={()=>{setisLoginmodalopen(true)}}> Login </div>
            <span  className="detailsaccount"onClick={()=>{setcreateaccount(true)}}> Create an account </span>
            </div>
            {/* Login modal */}
            <Modal isOpen={isLoginmodalopen} className='LoginModal' >
              <h2>
                <button onClick={()=>{setisLoginmodalopen(false)}}className='btn btn-danger close'>X</button>
               
            <form method='POST' onSubmit={(e)=>handlelogin(e)}>
              <h2 className='Createheading'>LOGIN</h2>
              <br/>
              <div>
              <input type="text" autoComplete='off' name="email" value={login.email} className="form-control username" 
                onChange={loginInput} required placeholder='Email'/>
              </div><br/>
              <div>
              <input type="password" autoComplete='off' name="password" value={login.password} 
              className="form-control username"  onChange={loginInput} required placeholder='Password'/>
              </div>
              <br/>
              <button className='btn btn-danger'>Login</button>
              <br/>
              <br/>
              <button className='btn btn-success' onClick={()=>{setcreateaccount(true);setisLoginmodalopen(false)}}>
                Create an Account</button>
            </form>
              <br/>
              <FacebookLogin 
              appId="5756080391068678"
              autoLoad={false}
              fields="name,email,picture"
              onClick={componentClicked}
              callback={()=>responseFacebook} 
              />
              <br />
             </h2>
            </Modal>
            {/* Create an account modal */}
            <Modal isOpen={createaccount} className='LoginModal'>
              <button onClick={()=>{setcreateaccount(false)}}className='btn btn-danger close'>X</button>  
              <h2 className='Createheading'>CREATE ACCOUNT</h2>
              <div>
              <form  method="POST" onSubmit={(e)=>handleSubmit(e)}>
                  <div>
                  <input type="text" autoComplete='off' name="fullname" placeholder='Fullname'
                  value={userRegistration.fullname} className="form-control username" onChange={handleInput}required/>
                  </div><br/>
                  <div>
                  <input type="text" autoComplete='off' name="email" placeholder='Email' 
                  value={userRegistration.email}  className="form-control username"onChange={handleInput}required />
                  </div><br/>
                  <div>
                  <input type="number" autoComplete='off' name="phone" placeholder='Phone' 
                  value={userRegistration.phone} className="form-control username" onChange={handleInput} required/>
                  </div><br/>
                  <div>
                  <input type="password" autoComplete='off' name="password" placeholder='Password'
                  value={userRegistration.password} className="form-control username"  onChange={handleInput}required/>
                  </div><br/>
                  <div>
                  <input type="password" autoComplete='off' name="conformPassword" placeholder='conformPassword'
                  value={userRegistration.conformPassword} className="form-control username"
                   onChange={handleInput} required/>
                  </div><br/>
                  <span ><button className='btn btn-success' >Sign Up</button>
                  <button className='btn btn-success Login-span' 
                  onClick={()=>{setcreateaccount(false);setisLoginmodalopen(true)}}>Login</button>
                  </span>
              </form>
                  <br/>
                  <GoogleLogin
                    clientId="206013516096-5h5uurf5k9genqppibohjscmt2ngg0fn.apps.googleusercontent.com"
                    buttonText="Sign-up with Gmail"
                    onSuccess={responseGoogle}
                    onFailure={responsefailGoogle}
                    cookiePolicy={'single_host_origin'}
                  />
              </div>
            </Modal> 
            </div> : 
//---------------------------------------------RENDER LOGOUT HEADER IF CONDITION IS FALSE-------------------------------
           <div>
              <div className="detailsheader">
              <div className="detailslogo">
              <span><Link to='/'><h2>e!</h2></Link></span>
                </div>
                <div className="detailsnavigation">
                <div  className="detailslogin">
                   <button id='logoutButton' onClick={Logout}>Logout</button>
                   </div>
                </div>
              </div>
            </div>
           }
           <ToastContainer/>
         </>
  )
}

