'use client'
import './style.css'
import { useRouter } from 'next/navigation'

export default function Sidebar(){

    const router = useRouter();
    
    return (
        <div className='sidebar'>
            <div>
                <label></label>
            </div>
            <h3 className='Account'><button onClick={() => router.push('/userAccount')} className='accountBtn'>userName</button></h3>
        </div>
    )
}