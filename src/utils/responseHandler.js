const response =(res,statusCode,message,data)=>{
    if(!res){
        console.error('Response Object is null');
    }
    const responseObj={
        status:statusCode<400 ?'success' :'error',
        statusCode:statusCode,
        message,
        data
    }

    return res.status(statusCode).json(responseObj);
}

export default response;