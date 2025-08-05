function addTask(){
    let taskinput=document.getElementById("taskinput");
    let taskList=document.getElementById("tasklist");

    if(taskinput.value===""){
        alert("please enter a task");
        return;
    }
    let li=document.createElement("li");
    li.innerHTML=`<span onclick="toggleTask(this)">${taskinput.value}</span> <button onclick="removeTask(this)">Delete</button>`;
    taskList.appendChild(li);
    taskinput.value="";

}

function removeTask(button){
    let li=button.parentElement;
    li.remove();
}
function toggleTask(task){
    task.classList.toggle("completed");
}