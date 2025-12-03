import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser';
import { fileURLToPath } from 'url';
import path from 'path';

const app = express()
app.use(express.json())
app.use(cors({
    origin : 'http://localhost:3000',
    credentials:true
}));
app.use(cookieParser());
app.use(express.urlencoded({extended : true}));
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/public/video',express.static(path.join(__dirname, '/public/video')));
app.use('/public/picture',express.static(path.join(__dirname, '/public/picture')));

import {
signIn,
    signUp,
    logOut,
    uploadVideo,
    pictureUpload,
    getProfilePic,
    getAllVideo,
    getAllChannel,
    getChannel,
    currentUserVideo,
    deleteVideo,
    otherChannelVid
} from './router/router.js'
import {isNewUser} from './middleware/validUser.js'
import {verifyToken} from './token/jwt.js'
import { uploadvidoe, uploadPic } from './fileupload/multer.js';

app.get('/', (req, res) => {
    res.send("hello how are");
});
app.post('/signIn',isNewUser, signIn)
app.post('/signUp', signUp)
app.delete('/logOut',verifyToken,logOut)
app.post('/vidoeUpload',verifyToken,uploadvidoe.single('file'),uploadVideo);
app.post('/profileUpload',verifyToken,uploadPic.single('file'),pictureUpload)
app.get('/getProfile',verifyToken,getProfilePic);
app.get('/getAllVideo',getAllVideo)
app.get('/getAllChannel',getAllChannel)
app.get('/currentUserVid',verifyToken,currentUserVideo)
app.post('/deleteVideo',verifyToken,deleteVideo)
app.post('/getChannel',getChannel);
app.post('/otherChannelVid',otherChannelVid)

app.listen(8000)