import jwt from "jsonwebtoken";
import Organization from "../models/Organization.js";

export const superAdminLogin = async (req,res)=>{
    try{
        const {email,password}=req.body;
    if(email!==process.env.SUPER_ADMIN_EMAIL || password!==process.env.SUPER_ADMIN_PASSWORD){
        return res.status(401).json({
            message:"Invalid credentials"
        });
    }
    const token=jwt.sign(
        {
            role:"SUPER_ADMIN"
        },
        process.env.JWT_SECRET,
        {
            expiresIn:"1d"
        }
    );
    return res.status(200).json({
        message:"Login successful",
        token
    });
}
catch(error){
    return res.status(500).json({
        message:"Server Error",
        error:error.message
    });
}
};
export const createOrganization = async (req,res)=>{
    try{
        const {name}=req.body;
        const existingOrganization = await Organization.findOne({ name });
        if(existingOrganization){
            return res.status(400).json({
        message:"Organization already exists"
        }); 
    }
        const organization = await Organization.create({name});
        return res.status(201).json({
        message:"Organization created successful",
        organization 
    });
    }catch(error){
        return res.status(500).json({
    message: "Server Error",
    error: error.message
});
    }
};
export const getOrganization=async (req,res)=>{
    try{
        const organizations=await Organization.find();
        return res.status(200).json({
            count: organizations.length,
            organizations}
    ); 
    }catch(error){
        return res.status(500).json({
    message: "Server Error",
    error: error.message
});
    }
};