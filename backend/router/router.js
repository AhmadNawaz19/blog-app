import {
    StoreUserSignIn, 
    getUserLogin, 
    ProfileUpdate, 
    getProfile,
    vidoeUpload,
    getHomeVideo,
    getAllUser,
    getCurrentUserVideo,
    deleteCurrentUserVideo,
    otherChannelVideo
} from '../model/connection.js'
import {creatToken} from '../token/jwt.js'
import bcrypt from 'bcrypt'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



export  const signIn = (req, res) => {
    let {userName,email,password,profile} = req.body;
    bcrypt.hash(password,10, async (err,hash) => {
        if(err) {
            return res.send('error in password hash.')
        }else{
            let response = await StoreUserSignIn(userName,email,password=hash,profile)
            const token = await creatToken(email);
            res.cookie('token',token,{
                httpOnly:true,
                secure : true,
                sameSite: 'strict',
                maxAge : 15*60*1000
            })
            res.send(response);
        }
    })
}
export const signUp = async (req, res) => {
    const {email, password} = req.body;
    let response = await getUserLogin(email);
    if(response.response == 404){
        res.send(response)
    }else{
        let user = response[0];
        bcrypt.compare(password,user.password,async (err,result) => {
            if(err) {
                res.send({msg : 'error in password comparison'})
            }else{
                if(!result){
                    res.send({msg: 'wrong password', response:500})
                }else{
                    const token = await creatToken(email);
                    res.cookie('token',token,{
                        httpOnly:true,
                        secure : true,
                        sameSite: 'strict',
                        maxAge : 15*60*1000
                    });
                    res.send({msg : 'user Login..'})
                }
            }
        })
    }
}

export const logOut = (req, res) => {
    res.clearCookie('token')
    res.send({msg :'user logOut'})
}

export const uploadVideo = async (req, res) => {
    let file = req.file?.filename;
    let email = req.user.email
    let response = await vidoeUpload(email,file)
    res.send(response)

}

export const pictureUpload = async (req, res) => {
    let file = req.file.filename
    let email = req.user.email
    let response = await ProfileUpdate(email,file);
    res.send(response)
}

export const getProfilePic = async (req, res) => {
    let email = req.user.email;
    let response = await getProfile(email)
    res.send(response[0])
}

export const getAllVideo = async (req, res) => {
    let response = await getHomeVideo();
    res.send(response)
}
export const getAllChannel = async (req, res) =>{
    let response = await getAllUser();
    res.send(response)
}

export const getChannel = async(req, res) => {
    let {email} = req.body;
    let user = await getProfile(email);
    res.send(user[0])
}

export const currentUserVideo = async (req, res) => {
    let email = req.user.email
    let response = await getCurrentUserVideo(email)
    res.send(response)
}

export const deleteVideo =  (req, res) => {
    let {name} = req.body;
    let filePath = path.join(__dirname,'../../public/video',name)
    fs.unlink(filePath,async (err) => {
        if(err) return res.send('error in delete the video from folder')
        let response = await deleteCurrentUserVideo(name)
        res.send(response)
    })

}

export const otherChannelVid = async (req, res) => {
    let {email} = req.body;
    let response = await otherChannelVideo(email)
    res.send(response)
}