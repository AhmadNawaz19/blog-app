'use client'
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import axios from "axios"
import './style.css'

export default function Page({params}){
    let data = useParams(params)
    let email = data.userInfo
    email = decodeURIComponent(email)

  const [profile, setprofile] = useState('')
  const [name, setName] = useState('')
  useEffect(() => {
    const getProfile = async () => {
      let response = await axios.post('http://localhost:8000/getChannel',{email})
      setprofile(response.data.profile)
      setName(response.data.userName)
    }
    getProfile()
  },[])

  const [video,setVideo] = useState([]);
  useEffect(() => {
    let getVideo = async () => {
      let response = await axios.post('http://localhost:8000/otherChannelVid',{email})
      setVideo(response.data)
    }
    getVideo()
  },[])

  const arr = []
  for(let i=0; i<video.length; i+=4){
    arr.push(video.slice(i,i+4))
  }

    return <>
    <div className="main">
          <div className="profile">
            <img src={profile? '/picture/'+profile:'/picture/default.png'}></img>
          </div>
          <h3>{name}</h3>
          <div className="content">
            {
              arr.map((video,idx )=> {
                return <div className="videoRow" key={idx}>
                    {
                      video.map((vid,idx) => {
                        return <div className="video" key={idx}>
                          <video id="video" src={'/video/'+vid.video} controls ></video>
                        </div>
                      })
                    }
                  </div>
              })
            }
          </div>
    </div>
    </>
}