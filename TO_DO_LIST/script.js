var input=document.getElementById("input")
var ul=document.getElementById("list")
function add(){
var ele=document.createElement("li")
ele.innerHTML=input.value+"<button onclick='deleteitem(event)'>DELETE</button>"
ul.append(ele)
}
function deleteitem(event){
event.target.parentElement.remove()
} 