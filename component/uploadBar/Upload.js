'use client'
import { useState } from 'react'
import './style.css'
import {MdOutlineVideoCall } from 'react-icons/md'
import axios from 'axios'

export default function Upload({fun}){

    const [profileData, setprofileData] = useState(null)
    const [msg, setMsg] = useState('')
    const uploadFile = async () => {
        const formData = new FormData();
        formData.append('file',profileData)
        let response = await axios.post('http://localhost:8000/vidoeUpload',
            formData,
            {
                withCredentials:true,
                headers : {
                    'Content-Type' : 'multipart/form-data'
                }
            });
        setprofileData(null)
        setMsg(response.data.msg)
        fun(response.data.msg)
        setTimeout(() => {
            setMsg('')
        }, 2000);
    }

    return (
        <div className='upload'>
            <form onSubmit={(e) => {e.preventDefault(), uploadFile()}} >
                <label htmlFor='file'><MdOutlineVideoCall />
                    <input 
                        type='file' 
                        id='file' 
                        name='file' 
                        style={{display:'none'}}
                        onChange={(e) => setprofileData(e.target.files[0])}>
                    </input>
                    <button type='submit'>upload</button>
                </label>
            </form>
            <div className={msg ? 'msg' : null}><h3>{msg ? msg : null}</h3></div>
        </div>
    )
}