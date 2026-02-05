let input = document.querySelector(".input");
let btn = document.querySelector("#btn");
let forshow = document.querySelector(".forshow");
let container = document.querySelector(".container");

let edittaskitem = null;

function formatText(text) {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

btn.addEventListener("click", () => {
  let addtask = formatText(input.value.trim());

  if (addtask === "") {
    alert("Please enter a task");
    return;
  }

  container.style.display = "none";

  // EDIT MODE
  if (edittaskitem) {
    edittaskitem.querySelector("span").innerHTML = addtask;
    edittaskitem = null;
    input.value = "";
    btn.innerText = "Add";
    return;
  }

  // ADD MODE
  forshow.innerHTML += `
    <div class="outer1">
      <span>${addtask}</span>
      <div class="main-btn"> 
        <button id="remove" onclick="delettask(this)">Remove</button>
        <button id="edit" onclick="edittask(this)">Edit</button>
      </div>
    </div>
  `;

  input.value = "";
});

function edittask(button) {
  let task1 = button.closest(".outer1");
  let tasktext = task1.querySelector("span").innerHTML;

  edittaskitem = task1;
  input.value = tasktext;
  btn.innerText = "Update";
  input.focus();
}

function delettask(button) {
  let confirmDelete = confirm("Are you sure you want to delete this task?");

  if (confirmDelete) {
    let task1 = button.closest(".outer1");
    task1.remove();

    if (forshow.children.length === 0) {
      container.style.display = "block";
    }
  }
}
