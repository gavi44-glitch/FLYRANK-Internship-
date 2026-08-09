const express = require("express"); 

const app = express();

const port = 3000;

const tasksList = [
    {"id":"001","title":"title_001","done":true},
    {"id":"002","title":"title_002","done":false},
    {"id":"003","title":"title_003","done":true}
]

function findTaskById(list,id){
    return list.find(task=> task.id === id) || null;
}

// STAGE 0 : HELLO SERVER
// app.get('/',(req, res) =>{
//     res.send("Hello ahh world");
// })

// STAGE 1 : ROOT AND HEALTH ENDPOINTS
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


// STAGE 2 : READ ENDPOINTS WITH 404
app.get('/tasks',(req,res) => {
     res.json(tasksList);
})

app.get('/tasks/:id',(req,res)=> {

    const id = req.params.id;

    const result = findTaskById(tasksList,id);

    if(!result){
        return res.status(404).json({"error": `Task with id ${id} not found`});
    }

    res.json(result);
})
   

app.listen(port, () => {

});
