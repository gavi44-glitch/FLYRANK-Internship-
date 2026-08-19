const express = require("express"); 

const app = express();
app.use(express.json());

const port = 3000;

const tasksList = [
    {"id":"001","title":"task_001","done":true},
    {"id":"002","title":"task_002","done":false},
    {"id":"003","title":"task_003","done":true}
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
   
//STAGE 3 : create with validation
app.post('/addNewTask',(req,res)=>{

    const {title} = req.body;

    if(!title){
        return res.status(400).json({
            error : "Task title must be filled !"
        })
    }

    const newTask = {
        id : "00" + (tasksList.length+1),
        title : title,
        done : false
    }

    tasksList.push(newTask);
    res.status(201).json(newTask);
})


app.listen(port, () => {

});
