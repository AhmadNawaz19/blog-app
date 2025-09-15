'use client'
import { useState } from 'react'
import NavBar from '../../../component/navbar/Navbar'
import './style.css'
import { useRouter } from 'next/navigation'
import {FaList} from 'react-icons/fa'

export default function UserAccount(){
    const router = useRouter();
    const videos = new Array(20).fill('vidoe');
    const arr = [];
    for(let i=0; i<videos.length; i += 4){
        arr.push(videos.slice(i,i+4));
    }

    const [hide,setHide] = useState(false)
    const toggle = () => setHide(!hide)

    return (
        <div className="AccountMain">
            <NavBar />
            <div className='ProfileSection'>
                <div className='profileImage'></div>
                <div className='userName'><h1>User Name</h1></div>
                <div className='loginBtn'><button onClick={() => router.push('/userAccount/userLogin')}>Login</button></div>
            </div>
            <div className='content'>

             {
                arr.map((video, idx) => {
                    return <div className='videoRow' key={idx}>
                {
                    video.map((_,i) => {
                        return <div className='video' key={i}>
                            <a className='showOption' onClick={toggle}><FaList /></a>
                            {
                                hide ? (
                                    <div className='option'><button className='deleteBtn'>Delete</button></div>
                                    ):null
                            }
                        </div>
                        })
                        }
                        </div>
                        })
                        } 
            </div>
        </div>
    )
}