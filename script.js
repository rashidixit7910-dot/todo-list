let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask(){

    let input = document.getElementById("taskInput");
    let task = input.value;

    if(task === ""){
        alert("Please enter task");
        return;
    }

    tasks.push({
        text: task,
        completed:false
    });

    saveTasks();
    input.value="";
}


function displayTasks(){

    let list = document.getElementById("taskList");
    list.innerHTML="";

    tasks.forEach((task,index)=>{

        let li=document.createElement("li");

        li.innerHTML=`
        <span onclick="completeTask(${index})"
        style="text-decoration:${task.completed?'line-through':'none'}">
        ${task.text}
        </span>

        <button onclick="editTask(${index})">
        Edit
        </button>

        <button onclick="deleteTask(${index})">
        Delete
        </button>
        `;

        list.appendChild(li);

    });

}


function editTask(index){

    let newTask = prompt(
        "Edit your task:",
        tasks[index].text
    );

    if(newTask !== null && newTask !== ""){

        tasks[index].text = newTask;

        saveTasks();

    }

}


function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

}


function completeTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();

}


function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    displayTasks();

}