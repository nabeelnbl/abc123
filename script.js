function showText(){
   const element = document.getElementById("demo");
   alert (element.textContent);
}


function changeText(){
   const element1 = document.getElementById("msg");
   element1.textContent="text updated";
   element1.style.color="red";
}


function addPara(){
    const para = document.createElement("p");
    para.id="newPara";
    para.textContent="this is new paragrapg";
    document.getElementById("container").appendChild(para);


}

function removePara() {
  const para = document.getElementById("newPara");
  if (para) para.remove();
}

document.getElementById("alertBtn").addEventListener("click", function() {
  alert("Button was clicked!");
});


function showAlert() {
    alert("Button was clicked!");
  }
