const inputTask = document.getElementById("inputTask")
const clickAddtask = document.getElementById("clickAddtask")
const taskList = document.getElementById("taskList")

clickAddtask.addEventListener("click", addTask)

function addTask() {
    const taskText = inputTask.value.trim();
    if (taskText === "")
        return;

    const li = document.createElement("li");
    li.classList.add("task");
    
    //  Task Text
    const span = document.createElement("span");
    span.textContent = taskText;
    
    
    // Done Btn
    const doneBtn = document.createElement("button");
    doneBtn.innerHTML = "✅";
    doneBtn.classList.add("icon-btn");
    doneBtn.addEventListener("click",() => {
        span.classList.toggle("completed")
    });
    

    // Delete Btn
    const deleteBtn = document.createElement("button")
    deleteBtn.innerHTML = "❌";
    deleteBtn.classList.add("icon-btn");
    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);

    
    taskList.appendChild(li);
    inputTask.value = "";
}

