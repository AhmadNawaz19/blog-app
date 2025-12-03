"use client";
import { useEffect, useState } from "react";
import NavBar from "../../../component/navbar/Navbar";
import "./style.css";
import { useRouter } from "next/navigation";
import { FaList } from "react-icons/fa";
import axios from "axios";

export default function UserAccount() {

  const router = useRouter();

  const [hide, setHide] = useState(false);
  const toggle = () => setHide(!hide);

  const [userLogin, setUserLogin] = useState(false)
  const [notLogin, setNotLogin] = useState('')
 
  const [profile, setProfile] = useState('')
  const [name, setName] = useState('')
  useEffect(() => {
    const getProfile = async () => {
      let response = await axios.get('http://localhost:8000/getProfile',{withCredentials:true})
      if(!response.data.profile){
        setUserLogin(false)
        setNotLogin('the User not login')
      }else{
        setProfile(response.data.profile)
        setName(response.data.userName)
        setUserLogin(true)
      }
    }
    getProfile()
  },[userLogin])

  const[Upprofile,setUPprofile] = useState(null)

    const uploadImg = async () => {
        const formData = new FormData()
        formData.append('file',Upprofile);
        let response = await axios.post('http://localhost:8000/profileUpload',formData,{
          withCredentials : true,
          headers : {
            "Content-Type" : "multipart/form-data"
          }
        })
    }

    const [video,setVideo] = useState([]);
    useEffect(() => {
      const getVideo = async () => {
        let response = await axios.get('http://localhost:8000/currentUserVid',{withCredentials:true})
        setVideo(response.data)
      }
      getVideo()
    },[])
    const arr = [];
    for (let i = 0; i < video.length; i += 4) {
      arr.push(video.slice(i, i + 4));
    }

    const logOut = async () => {
    let response = await axios.delete('http://localhost:8000/logOut',{withCredentials:true});
    setUserLogin(false)
    setProfile('')
    setName('')
    setVideo([])
  }

  const deleteVideo = async (name) =>{
    let response = await axios.post('http://localhost:8000/deleteVideo',{name},{withCredentials:true})
    setVideo(video.filter((item) => item.video != name))
  }

  return (
    <div className="AccountMain">
      <NavBar />
      <div className="ProfileSection">
        <div className="profileImage">
          <form onSubmit={(e) => {e.preventDefault(),uploadImg()}}>
            <label id='accountImg' htmlFor='file'>
              <img src={profile ? `/picture/${profile}`: '/picture/default.png'} alt="profile pic" />
              <input type='file' id='file' name='file' style={{display:"none"}} onChange={(e) => setUPprofile(e.target.files[0])}></input>
              <button type='submit'>save</button>
            </label>
          </form>
        </div>
        <div className="userName">
          <h1>{name ? name : 'signIn'}</h1>
        </div>
        <div className="loginBtn">
          {
            userLogin ? (
              <button onClick={logOut}>LogOut</button>
            ):(
              <button onClick={() => router.push("/userAccount/userLogin")}>Login</button>
            )
          }
        </div>
      </div>
      <div className="content">
        <h1 className="notLoginMsg">{notLogin}</h1>
        {arr.map((video, idx) => {
          return (
            <div className="videoRow" key={idx}>
              {video.map((vid, i) => {
                return (
                  <div className="video" key={i}>
                    <a className="showOption" onClick={toggle}>
                      <FaList />
                    </a>
                    {hide ? (
                      <div className="option">
                        <button className="deleteBtn" onClick={() => deleteVideo(vid.video)}>Delete</button>
                      </div>
                    ) : null}
                    <video src={`/video/${vid.video}`} style={{height:'100%', width:'100%'}} controls></video>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
