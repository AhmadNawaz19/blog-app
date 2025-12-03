import ChannelPage from '../../../../component/userPage/ChannelPage'
import {FaArrowLeft} from 'react-icons/fa'
import './style.css'
import {getAllUser} from '../../../../backend/model/connection.js'

export default function UserPage(){
  return(
    <div className='channelHome'>
      <a href='../../channels'><FaArrowLeft/>channels</a>
      <ChannelPage />
    </div>
  ) 
}
export async function generateStaticParams() {
  let response = await getAllUser()
  return response.map((user) => ({
    userInfo : user.email
  }))
}
export const revalidate = 60