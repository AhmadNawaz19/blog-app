'use client'
import { useState } from 'react'
import './style.css'

export default function NavBar({func}){

    const [user,setUser] = useState('')

    return (
        <div className='navbar'>
            <div className='logo'>
                <h2>Blog App</h2>
            </div>
            <div className='search'>
                    <input type='text' 
                    value={user} 
                    placeholder='Search' 
                    onChange={(e) => {
                        const value = e.target.value
                        setUser(e.target.value)
                        func(value)
                }}></input>
            </div>
            <div className='menu'>
                <a href={'/'}>Home</a>
                <a href='/channels'>Channels</a>
                <a href='/userAccount'>Account</a>
            </div>
        </div>
    )
}