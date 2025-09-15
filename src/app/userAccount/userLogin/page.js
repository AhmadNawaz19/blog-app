"use client";
import { useState } from "react";
import "./style.css";
import NavBar from "../../../../component/navbar/Navbar";
export default function Userlogin() {
  const [userLogin, setUserLogin] = useState(false);

  const toogle = () => setUserLogin(!userLogin)

  return (
    <>
      <NavBar />
    <div className="loginMain">
      {userLogin ? (
        <div className="signUp">
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="email" name="" placeholder="Email" required></input>
            <input
              type="password"
              name=""
              placeholder="Password"
              required
            ></input>
            <button type="submite">signUp</button>
          </form>
          <p>if dont have account? <button onClick={toogle}>signIn</button></p>
        </div>
      ) : (
        <div className="signIn">
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Full Name" required></input>
            <input type="email" placeholder="Email" required></input>
            <input type="password" placeholder="Password" required></input>
            <button type="submite">signIn</button>
          </form>
            <p>if already have account? <button onClick={toogle}>signUp</button></p>
        </div>
      )}
    </div>
  </>
  );
}
