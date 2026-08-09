const express = require("express"); 

const app = express();

const port = 3000;

// app.get('/',(req, res) =>{
//     res.send("Hello ahh world");
// })

app.get('/',(req,res)=>{

    const responseData = {
        "name" :"TASK API",
        "version" : "1.0",
        "endpoints" : ["/tasks"]
    }

    res.json(responseData);
})

app.get('/health',(req,res)=>{

    const responseData = {
        "status" : "ok"
    }

    res.json(responseData);
})

app.listen(port, () => {

});
