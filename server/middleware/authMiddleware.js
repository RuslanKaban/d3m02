const jwt = require('jsonwebtoken')

const authMiddleware = (req,res,next) => {
    const token = req.headers.authorization

    if(!token){
       return res.status(401).json({message: 'token not found'})
    }

    try{
        const result = jwt.verify(token, 'secret_key')

        req.user = result

        next()
    }
    catch(error){
        res.status(401).json({message: error.message})
    }
}

module.exports = authMiddleware



