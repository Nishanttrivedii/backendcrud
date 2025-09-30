const errorHandling = (err, req, res, next) =>{
console.log("errorstack is",err.stack);
console.log("result is",err.stack);
res.status(500).json({
    status:500,
    message:"Something went wrong",
    error:err.message,

})

}
export default errorHandling