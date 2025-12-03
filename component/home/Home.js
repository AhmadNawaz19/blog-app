"use client";
import { useEffect, useState } from "react";
import Sidebar from "../sideBar/Sidebar";
import "./style.css";
import axios from "axios";
import Upload from "../uploadBar/Upload";

export default function Home() {

  const [video, setVideo] = useState([])
  const [updateVideo,setUpdVideo] = useState(false)
  useEffect(() => {
    let getAllVideo = async () => {
      let response = await axios.get('http://localhost:8000/getAllVideo')
      setVideo(response.data)
    }
    getAllVideo();
    setUpdVideo(false)
  },[updateVideo])

  const arr = [];
  for (let i = 0; i < video.length; i += 4) {
    arr.push(video.slice(i, i + 4));
  }

  const reciveMsg = (msg) => {
    setVideo(video.filter(item => {return item}))
    setUpdVideo(true)
  }

  return (
    <>
    <div className="home">
      <Sidebar />
      <div className="content">
        {arr.map((videos, idx) => {
          return (
            <div key={idx} className="videoRow">
              {videos.map((video, i) => {
                return <div key={i} className="video">
                  <div className="vidoeCont">
                    <video 
                      src={`/video/${video.video}`} 
                      style={{height : '100%', width: '100%', borderRadius:'10px'}}
                      controls
                    >
                      </video>
                  </div>
                  <div className="Profiel">
                    <div className="profileImg">
                      <img src={`/picture/${video.profile}`} height={'100%'} width={'100%'} style={{borderRadius:'50%'}}/>
                    </div>
                    <h5 className="userName">{video.userName}</h5>
                  </div>
                </div>;
              })}
            </div>
          );
        })}
      </div>
    </div>
      <Upload fun = {reciveMsg}/>
    </>
  );
}
