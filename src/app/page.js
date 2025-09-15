import Home from '../../component/home/Home'
import NavBar from '../../component/navbar/Navbar'
import Upload from '../../component/uploadBar/Upload'
import './page.css'

export default function Page(){
  return (
    <div className="main">
      <NavBar />
      <Home />
      <Upload />
    </div>
  )
}