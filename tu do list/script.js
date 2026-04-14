const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

button.addEventListener("click", function () {
    if (input.value === "") {
        alert("Please Enter Task");
    }
    else {
        const listdiv = document.createElement("div1");
        const li = document.createElement("li");
        const btn = document.createElement("button");

        li.textContent = input.value;
        btn.textContent = "Remove";

        list.appendChild(listdiv);
        listdiv.appendChild(li);
        listdiv.appendChild(btn);
        input.value = "";


        btn.addEventListener("click", () => {
            li.parentNode.remove();
            input.value = "";
        })
    }
    return;
});



