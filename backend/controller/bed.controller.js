import prisma from "../config/db.js";

export const createBed = async(req,res)=>{
  try{

    const bed = await prisma.bed.create({
      data:req.body
    });

    res.json(bed);

  }catch(err){
    res.status(500).json({error:err.message})
  }
}


export const getAvailableBeds = async (req, res) => {
  try {
    const beds = await prisma.bed.findMany({
      where: {
        status: "VACANT"
      },
      include: {
        ward: true
      }
    });

    res.json(beds);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const getBeds = async(req,res)=>{
  try{

    const beds = await prisma.bed.findMany({
      include:{
        ward:true,
        patient:true
      }
    });

    res.json(beds)

  }catch(err){
    res.status(500).json({error:err.message})
  }
}