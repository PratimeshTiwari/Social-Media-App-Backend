// export const asyncHanlder = (requestHandler) =>{
//     (req,res,next)=>{
//         Promise.resolve(requestHandler(req,res,next)).catch((err)=>next);
//     }
// }

export const asyncHandler = (fn) = async (req,res,next) =>{
    try{
        await fn(req,res,next);
    }catch(error){
        console.log("Error caught : ",error);
        res.status(error.code ?? 500).json({
            success : false,
            message : error.message ?? "Error BoilerMSG"
        })
    }
}