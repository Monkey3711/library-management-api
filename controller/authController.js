const user = require("../model/users");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (id)=>{
    return jwt.sign({id}, process.env.JWT_SECRET,{
        expiresIn:"7d"
    });
};

exports.register = async (req,res)=>{

    try{

        const {name,email,password,role} = req.body;

        const exitingUser = await user.findOne({email});

        if(exitingUser)
            return res.status(400).json({message:"user already exit"});

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = await user.create({
            name,
            email,
            password:hashedPassword,
            role
        });

        res.status(200).json(
            {
                _id:user._id,
                name: user.name,
                email:user.email,
                role:user.role,
                token:generateToken(user._id)
            }
        )

    }catch(error){
        res.status(500).json({message:error.message})
    }
};

exports.login = async(req,res)=>{
    try{
        const {email,password} = req.body;

        const User = await user.findOne({email});

        if(!User)
            return res.status(400).json({message:"Invalid credential"});

        const isMatch = await bcrypt.compare(password,User.password);
        if(!isMatch)
            return res.status(400).json({message:"Invalid credential"});
        
        res.json({
            _id:User._id,
            name: User.name,
            email: User.email,
            role: User.role,
            token: generateToken(User._id)
        })
    }catch(error){
        res.status(500).json({message:error.message});
    }
}



