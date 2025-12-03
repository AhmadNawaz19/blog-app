'use client'
import NavBar from "../../../component/navbar/Navbar";
import "./style.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Page() {

  const [channel,setChannel] = useState([])
  const router = useRouter();

  useEffect(() => {
    let getAllVideo = async () => {
      let response = await axios.get('http://localhost:8000/getAllChannel')
        setChannel(response.data)
      }
      getAllVideo();
    },[])

  const arr = [];
  for (let i = 0; i < channel.length; i += 3) {
    arr.push(channel.slice(i, i + 3));
  }

  const [search, setSearchUser] = useState('')
  const searchUser = (name) => {
    setSearchUser(name)
  }
  useEffect(() => {
    if(search === ''){
      setChannel(channel)
    }else{
      setChannel(
        channel.filter(user =>  user.userName.toLowerCase().includes(search.toLowerCase())
      ))
    }
  },[search])

  return (
      <div className="channelMain">
        <title>Channels</title>
      <NavBar func = {searchUser}/>
        {arr.map((users, idx) => {
          return <div className="userArr" key={idx}>
              {users.map((user, i) => {
                return <div className="searchUser" onClick={() => router.push('/userPage/'+user.email)} key={i}>
                  <div className="profile">
                    <img src={`/picture/${user.profile}`} height={'100%'} width={'100%'} style={{borderRadius:'50%'}}/>
                  </div>
                  <div className="name">
                    <h3>{user.userName}</h3>
                  </div>
                </div>;
              })}
            </div>
        })}
      </div>
  );
}
