let currentUser = localStorage.getItem("currentUser");
let locationUser = localStorage.getItem(currentUser + "location");

if (!currentUser || currentUser.trim() === "" ){
    currentUser = "Hollow"
}
if(!locationUser || locationUser.trim() === ""){
    locationUser = "from space"
}


document.getElementById("welcome").textContent =`Welcome ${currentUser} from ${locationUser}`

//let tasks = JSON.parse(localStorage.getItem(currentUser + "Tasks")) || [];


let arrayOfTask = [];

if(localStorage.getItem("Tasks")){
    arrayOfTask = JSON.parse(localStorage.getItem("Tasks"))
}

let taskDiv =document.getElementById("Tasks")

getDataFromLocalStorage();


document.getElementById("addTask").onclick = function() {
    if(taskInput.value !== ""){
        addTaskToArray(taskInput.value);
        taskInput.value = "";
    }
}


taskDiv.addEventListener("click", (e) =>{
    if(e.target.classList.contains("del")){

     deleteTaskWith(e.target.parentElement.getAttribute("data-id"));

     e.target.parentElement.remove();
    }
    if (e.target.classList.contains("task")) {
        let taskId = e.target.getAttribute("data-id");
        toggleTaskWith(taskId);

        // تبديل اللون
        e.target.classList.toggle("done");
    }
})


function addTaskToArray(taskText){
    //taskdata
    const task = {
    id:Date.now(),
    title: taskText,
    completed: false
};
arrayOfTask.push(task)

addEleToPage(arrayOfTask)

adddatatolocstr(arrayOfTask)
}


function addEleToPage(arrayOfTask){
    taskDiv.innerHTML = "";
    arrayOfTask.forEach((task) => {
    let li = document.createElement ("li")
    li.className = "task" 
    if(task.completed){
        li.className ="task done"
    }
    li.setAttribute("data-id", task.id)
    li.appendChild(document.createTextNode(task.title))
    
    let button = document.createElement("button")
    button.className = "del"
    button.appendChild(document.createTextNode("delete"))
    li.appendChild(button)
    
    taskDiv.appendChild(li);
});

}

function adddatatolocstr(arrayOfTask){
    window.localStorage.setItem("Tasks", JSON.stringify(arrayOfTask));
}

function getDataFromLocalStorage(){
    let data = window.localStorage.getItem("Tasks")
    if(data){
        let tasks = JSON.parse(data)
    addEleToPage(tasks);
    }
}

function deleteTaskWith(taskId){
    arrayOfTask = arrayOfTask.filter((task) => task.id != taskId)
    adddatatolocstr(arrayOfTask)
}

function toggleTaskWith(taskId) {
    for (let i = 0; i < arrayOfTask.length; i++) {
        if (arrayOfTask[i].id == taskId) {
            arrayOfTask[i].completed = !arrayOfTask[i].completed; // قلب القيمة
            break;
        }
    }
    adddatatolocstr(arrayOfTask);
}