const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask(){

  if(taskInput.value === ""){
    alert("Please enter a task");
    return;
  }

  let li = document.createElement("li");

  let taskText = document.createElement("span");
  taskText.innerText = taskInput.value;

  li.appendChild(taskText);

  let actions = document.createElement("div");
  actions.classList.add("actions");

  // Complete Button
  let completeBtn = document.createElement("button");
  completeBtn.innerText = "Done";
  completeBtn.classList.add("complete-btn");

  completeBtn.onclick = function(){
    taskText.classList.toggle("completed");
  };

  // Delete Button
  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.onclick = function(){
    li.remove();
  };

  actions.appendChild(completeBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(actions);

  taskList.appendChild(li);

  taskInput.value = "";
}