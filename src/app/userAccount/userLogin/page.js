"use client";
import { useState } from "react";
import "./style.css";
import NavBar from "../../../../component/navbar/Navbar";
import axios from "axios";
import { useRouter } from "next/navigation";
export default function Userlogin() {

  const router = useRouter();
  const [userLogin, setUserLogin] = useState(false);
  const toogle = () => setUserLogin(!userLogin)
  const [user, setUser] = useState({
    userName : '',
    email : '',
    password : '',
    profile : 'default.png'
  })

  const setValue = (e) => {
    setUser({
      ...user,
      [e.target.name] : e.target.value
    });
  }

  const signIn = async (e) => {
    const response = await axios.post('http://localhost:8000/signIn',user,{withCredentials:true});
    if(response.data.response == 'bad'){
      setUser({
        userName : '',
        email : response.data.msg,
        password : ''
      })
    }else{
      setUser({
        userName : '',
        email : '',
        password : ''
      })
      router.push('/')
    }
    
  }
  const signUp = async () => {
    let response = await axios.post('http://localhost:8000/signUp',user,{withCredentials:true});
    if(response.data.response == 404){
      setUser({
        email : response.data.msg,
        password : ''
      })
    }else if(response.data.response == 500)
      setUser({
          email : '',
          password : response.data.msg
      })
      else{
        router.push('/userAccount')
      }
  }

  return (
    <>
      <NavBar />
    <div className="loginMain">
      {userLogin ? (
        <div className="signUp">
          <form onSubmit={(e) => {e.preventDefault(),signUp()}}>
            <input type="email" name="email" placeholder="Email" value={user.email} onChange={setValue}></input>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={user.password}
              onChange={setValue}
            ></input>
            <button type="submite">signUp</button>
          </form>
          <p>if dont have account? <button onClick={toogle}>signIn</button></p>
        </div>
      ) : (
        <div className="signIn">
          <form onSubmit={(e) => {e.preventDefault(),signIn()}}>
            <input type="text" name="userName" value={user.userName} placeholder="Full Name" onChange={setValue} ></input>
            <input type="email" name="email" value={user.email} placeholder="Email" onChange={setValue} ></input>
            <input type="password" name="password" value={user.password} placeholder="Password" onChange={setValue} ></input>
            <button type="submite">signIn</button>
          </form>
            <p>if already have account? <button onClick={toogle}>signUp</button></p>
        </div>
      )}
    </div>
  </>
  );
}
