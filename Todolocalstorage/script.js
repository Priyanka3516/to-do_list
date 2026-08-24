const inputBox=document.getElementById("input-box");
 const listcontainer=document.getElementById("list-container");
 function AddTask(params) {
    if (inputBox.value === '') {
        alert("YoU MUST WRITE SOMETHIMG!");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML=inputBox.value;
        listcontainer.appendChild(li);
        inputBox.value ="";
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
     saveData();
    
 }
 listcontainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if (e.target.tagName ==="SPAN") {
        e.target.parentElement.remove();
        saveData();
        
    }
 },false);


 function saveData(params) {
    localStorage.setItem("data",listcontainer.innerHTML);
 }
 function showTask(params) {
    listcontainer.innerHTML = localStorage.getItem("data");

 }
 showTask();
 
