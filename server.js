const express = require("express"); 
const setupSwagger = require('./swagger.js');

const app = express();
app.use(express.json());

setupSwagger(app);

const port = 3000;

const tasksList = [
    {"id":1,"title":"task_001","done":true},
    {"id":2,"title":"task_002","done":false},
    {"id":3,"title":"task_003","done":true}
]

function findTaskById(list,id){
    return list.find(task=> task.id === Number(id)) || null;
}

function deleteTaskById(list,id){

   const index = list.findIndex(task=>task.id === id);

   if(index!=-1){
    // splice is used to modify array in place (without making new array)
    list.splice(index,1);
    console.log("Task deleted!");
    return true;
   }else{
    console.log("Task not found!");
    return false;
   }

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
        id: tasksList.length ? Math.max(...tasksList.map(t => t.id)) + 1 : 1,
        title: title,
        done: false
    };
    // stored only in RAM, once the server restarted, the new value will be gone. 

    tasksList.push(newTask);
    res.status(201).json(newTask);
})

// STAGE 4 : full CRUD 
app.put('/updateTask/:id', (req,res)=>{

    const id = req.params.id;
    const {title} = req.body;
    const {done} = req.body;

    if(!id){
       return res.status(400).json("Invalid body!");
    }

    const task = findTaskById(tasksList,id);

    if(!task){
       return res.status(404).json("Unknown id!");
    }else{
        // updated in RAM only, once the server restarted, 
        // updated value will be gone. 
        task.title = title;
        task.done = done;
        
    }
    return res.status(200).json(task);  
})

// TINGGAL DELETION KYAA 

app.delete('/deleteTask/:id',(req,res)=>{

    const id = Number(req.params.id);

    if(!id){
        return res.status(400).json("Unknown id")
    }

    const isDeleted = deleteTaskById(tasksList, id);

    if(!isDeleted){
        return res.status(404).json({error : "Task not found!"});
    }
    
    return res.status(200).json(`Task with id ${id} has been deleted succesfully!`)
})

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});
