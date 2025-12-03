import jwt from 'jsonwebtoken'
export const creatToken = (email) => {
    return jwt.sign({
        email
    },
    'ahmad',
    {expiresIn:"15m"}
)
}

export const verifyToken = (req,res, next) => {
    let token = req.cookies.token
    if(!token){
        res.send({msg : 'the user not login'})
    }else{
        let decode =  jwt.verify(token,'ahmad');
        req.user = decode;
        next();
    }
}