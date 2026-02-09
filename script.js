var addpopupbutton=document.getElementById("add-pop-button")
var popupoverlay=document.querySelector(".pop-overlay")
var popupbox=document.querySelector(".popup-box")

addpopupbutton.addEventListener("click",function(){
    popupoverlay.style.display="block"
    popupbox.style.display="block"
})
var cancelbook=document.getElementById("Cancel-book")
cancelbook.addEventListener("click",function(event){
    event.preventDefault()
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})
var container=document.querySelector(".container")
var Addbook=document.getElementById("Add-book")
var booktitle=document.getElementById("Book-title")
var bookauthor=document.getElementById("Book-author")
var bookdescription=document.getElementById("book-description")


Addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitle.value}</h2>
            <h5>${bookauthor.value}</h5>
            <p>${bookdescription.value}</p>
            <button>Delete</button>`
            container.append(div)
             popupoverlay.style.display="none"
             popupbox.style.display="none"
             
})
function deletebook(event){
    event.target.parentElement.remove()
}