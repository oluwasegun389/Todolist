function addTask() {
  const input = document.getElementById("task-input");
  const taskText = input.value.trim();

  if (taskText !== "") {
    const li = document.createElement("li");
    li.innerHTML = `${taskText} <span onclick="removeTask(this)">❌</span>`;
    document.getElementById("task-list").appendChild(li);
    input.value = "";
  }
}

function removeTask(span) {
  span.parentElement.remove();
}
