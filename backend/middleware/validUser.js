import {getAllUser} from '../model/connection.js'

export const isNewUser = async (req, res, next) => {  
    const {email} = req.body;
    let user = await getAllUser();
    let validUser = user.find((user) => user.email === email);
    if(validUser){
        res.send({response : "bad",msg : 'the user exist'})
    }else{
        next();
    }
  
}