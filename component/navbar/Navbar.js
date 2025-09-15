'use client'
import './style.css'

export default function NavBar(){
    return (
        <div className='navbar'>
            <div className='logo'>
                <h2>Blog App</h2>
            </div>
            <div className='search'>
                <input type='text' placeholder='Search'></input>
            </div>
            <div className='menu'>
                <a href={'/'}>Home</a>
                <a href='/channels'>Channels</a>
                <a href='/userAccount'>Account</a>
            </div>
        </div>
    )
}