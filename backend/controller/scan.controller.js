import prisma from "../config/db.js";

export const uploadScan = async(req,res)=>{
  try{

    const {patientId,title,fileUrl} = req.body;

    const scan = await prisma.scanReport.create({
      data:{
        patientId,
        title,
        fileUrl
      }
    });

    res.json(scan);

  }catch(err){
    res.status(500).json({error:err.message})
  }
}

export const getPatientScans = async(req,res)=>{
  try{

    const scans = await prisma.scanReport.findMany({
      where:{patientId:req.params.id}
    });

    res.json(scans);

  }catch(err){
    res.status(500).json({error:err.message})
  }
}