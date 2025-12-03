import multer from 'multer'
import crypto from 'crypto'
import path from 'path';

let storage = multer.diskStorage({
    destination: (req,file,cb) => {
        cb(null, './public/video')
    },
    filename: (req,file,cb) => {
        crypto.randomBytes(12,function(err,name){
            let fn = name.toString('hex')+path.extname(file.originalname)
            cb(null,fn)
        })
    }
})
export const uploadvidoe = multer({storage})

storage = multer.diskStorage({
    destination : (req,file,cb) => {
        cb(null, './public/picture')
    },
    filename : (req,file,cb) => {
        crypto.randomBytes(12,function(err,name) {
            let fn = name.toString('hex')+path.extname(file.originalname)
            cb(null,fn)
        })
    }
})
export const uploadPic =  multer({storage})