import http from "http";
const server=http.createServer((req,res)=>{
    const url=req.url;

    const data = {
        name:"xyz",
        rollno:10
    }

    if(url==="/"){
        res.write("home page");
    }
    else if(url=="/contact" && req.method=="GET"){
        res.write("contact page");
    }
    else if(url=="/data" && req.method=="POST"){
        res.write("data page");
    }
    else if(url=="/sendData" && req.method=="POST"){
        let body="";
        req.on("data",(chunk)=>{
            body+=chunk;
        })
        req.on("end",()=>{
            console.log(body,"Received data:");
            res.write("Data received successfully");
            res.write(body);
        })
    }

    else{
        res.write("Error page");
    }
    res.end();
    })

    server.listen(4001,()=>{
        console.log("server is running on port 4001");
    });