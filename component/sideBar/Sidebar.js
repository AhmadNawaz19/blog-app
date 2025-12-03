'use client'
import { useEffect, useState } from 'react';
import './style.css'
import { useRouter } from 'next/navigation'
import axios from 'axios';
import Image from 'next/image';

export default function Sidebar(){

    const router = useRouter();
    const [profile, setProfile] = useState('')
    const [name, setName] = useState('')
    useEffect(() => {
        const getProfile = async () => {
            let response = await axios.get('http://localhost:8000/getProfile',{withCredentials:true})
            setProfile(response.data.profile)
            setName(response.data.userName)
        }
        getProfile()
    },[])
    
    return (
        <div className='sidebar'>
            <div>
                <label id='proHome'>
                    <Image 
                        src={profile ? `/picture/${profile}`: '/picture/default.png'}
                        height={70}
                        width={70}
                        alt='profile img'
                        style={{borderRadius:'50%'}}
                    />
                </label>
            </div>
            <h3 className='Account'><button onClick={() => router.push('/userAccount')} className='accountBtn'>{name ? name : 'Login'}</button></h3>
        </div>
    )
}