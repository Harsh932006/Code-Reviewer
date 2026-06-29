const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");

const signup = async (req, res) => {
    if(req.body == undefined){
        return res.status(401).json({
            message: "All the feilds must be filled before signing up"
        })
    }
    const {username, email, password} = req.body;

    if(!username){
        return res.status(401).json({
            message: "Username is required"
        })
    }
    if(!email){
        return res.status(401).json({
            message: "Email is required"
        })
    }
    if(!password){
        return res.status(401).json({
            message: "Password is required"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = await userModel.create({
        username,
        email,
        password: hashedPassword,
    });

    req.session.userId = user._id;
    req.session.save();

    res.status(200).json({
        message: "User registered successfully",
    })
}

const login = async (req, res) => {
    const {email, password} = req.body;

    const user = await userModel.findOne({email});

    if(!user){
        return res.status(404).json({
            message: "User not found"
        })
    }

    const isCorrectPassword = bcrypt.compare(password, user.password);

    if(!isCorrectPassword){
        return res.status(401).json({
            message: "Invalid password"
        })
    }
    
    req.session.regenerate((err) => {
        if(err){
            return res.status(500).json({
                message: "Session error"
            })
        }

        req.session.userId = user._id;

        req.session.save((err) => {
            if(err){
                return res.status(500).json({
                    message: "Session save failed"
                })
            }

            res.status(200).json({
                message: "User logged in successfully"
            })
        })
    });
}

const logout = async (req, res) => {
    
    req.session.destroy((err) => {
        if(err){
            return res.status(500).json({
                message: "Session error"
            })
        }
    });

    res.clearCookie("connect.sid");

    res.status(200).json({
        message: "User logged out successfully"
    })
}

const getCurrUser = async (req, res) => {
    const userId = req.session.userId;

    if(!userId){
        return res.status(404).json({
            message: "Not Authenticated"
        })
    }

    const user = await userModel.findById(userId);

    if(!user){
        return res.status(404).json({
            message: "User not found"
        })
    }

    res.status(200).json({
        message: "User authenticated",
        user: {
            username: user.username,
            email: user.email
        }
    })
}

module.exports = {
    signup,
    login,
    logout,
    getCurrUser
}