import { response } from 'express';
import sql from 'mysql2/promise';
const connection = await sql.createConnection({
    host : 'localhost',
    user : 'root',
    password : 'ahmad',
    database : 'blog'
});

export const getAllUser = async () => {
    try{
        const [user] = await connection.query('select * from user');
        return user;
    }catch(err){
        return err
    }
}

export const StoreUserSignIn = async (userName,email,password,profile) => {
    try{
        connection.query('insert into user value (?,?,?,?)',[userName,email,password,profile])
        return {msg : 'user SignIn'}
    }catch(err){
        return {msg : 'the error occur in storeUserSignIn',err}
    }
}

export const getUserLogin = async (email) => {
    try{
        let [user] = await connection.query('select * from user where email = ?',[email]);
        if(user.length == 0){
            return {msg: 'something wrong',response : 404}
        }else{
            return user
        }
    }catch(err){
        return {msg : 'error in getUserLogin',err}
    }   
}

export const vidoeUpload = async (email,video) => {
    try{
        connection.query('insert into content value (?,?)',[email,video])
        return {msg : 'the vidoe upload'}
    }catch(err){
        return {msg : 'error in video upload', err}
    }
}

export const ProfileUpdate = async (email,profile) => {
    try{
        connection.query('update user set profile = ? where email = ?', [profile,email]);
        return {msg : 'the profile updated'}
    }catch(err){
        return {msg : 'error in profileUpdates',err}
    }
}

export const getProfile = async (email) => {
    try{
        let [profile] = await connection.query('select userName,profile from user where email = ?',[email])
        return profile
    }catch(err)  {
        return {msg : 'error in getProile',err}
    }
}

export const getHomeVideo = async () =>{
    try{
       let [videos] = await connection.query('select * from user u join content c on u.email = c.email')
       return videos
    }catch(err){
        return {msg : 'error in get All video',err}
    }
}

export const getCurrentUserVideo = async (email) => {
    try{
        let [video] = await connection.query(
            'select c.video from user as u inner join content as c on u.email = c.email where c.email = ?',[email]
        )
        return video
    }catch(err){
        return {msg : 'the error occure in get Current User video',err}
    }
}

export const deleteCurrentUserVideo = async (video) => {
    try{
        connection.query('delete from content where video = ?',[video])
        return {msg : 'the video deleted'}
    }catch(err){
        return {msg : 'the error in delete video of current user',err}
    }
}

export const otherChannelVideo = async (email) => {
    try{
        let [video] = await connection.query('select video from content where email = ?',[email]);
        if(video.length == 0){
            return {msg : 'no content uploaded'}
        }else{
           return video
        }
    }catch(err){
        return {msg : 'error in get other channel video',err}
    }
}