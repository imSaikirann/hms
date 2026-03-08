import prisma from "../config/db.js";

export const createWard = async (req,res)=>{
  try{

    const ward = await prisma.ward.create({
      data:req.body
    });

    res.json(ward);

  }catch(err){
    res.status(500).json({error:err.message})
  }
}

export const getWards = async(req,res)=>{
  try{

    const wards = await prisma.ward.findMany({
      include:{
        beds:true
      }
    });

    res.json(wards);

  }catch(err){
    res.status(500).json({error:err.message})
  }
}