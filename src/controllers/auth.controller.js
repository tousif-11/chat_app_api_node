const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


async function userRegister(req, res) {

    const { username, email, password } = req.body;

    const isUserExist = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    });

    if(isUserExist){
        return res.status(400).json({
            message: "User already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hashedPassword
    })

    const token = jwt.sign({
        id: user._id
    },process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(201).json({
        message: "User Register Successful"
    })
};



async function loginUser(req,res){
    const {username, email, password} = req.body

    const user = await userModel.findOne({
        $or: [
            {username: username},
            {email: email}
        ]
    });

    if(!user){
        return res.status(401).json({
            message: "Invalid"
        });
    };

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
        return res.status(401).json({
            message: "Invalid credentials",
            
        });
    };

    const token = jwt.sign({
        id: user._id,
       
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message: "User logged in successfully",
        
    });
};


module.exports = {userRegister, loginUser}