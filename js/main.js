var siteNameInput = document.getElementById("siteName");
var siteUrlInput = document.getElementById("siteUrl");
var submitBtn=document.getElementById("submitBtn");
var allSites = [];

// regex
var regex={
    siteName:{
        value:/^[A-Za-z]{3,}$/,
        isValid: false
    },
    siteUrl:{
        value:/^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})$/,
        isValid:false
    }

}

if(localStorage.getItem("bookmarks")!==null){
    allSites=JSON.parse(localStorage.getItem("bookmarks"));
     display();
}

//add

function add() {
    var site = {
        siteName: siteNameInput.value,
        siteUrl: siteUrlInput.value,
    };
    allSites.push(site);
    localStorage.setItem("bookmarks",JSON.stringify(allSites)); 
    display();
    clearInputs();
  
}

//clear
function clearInputs() {
    siteNameInput.value = null;
    siteUrlInput.value = null;
}
//display
function display() {
    var cartona = "";
    for (var i = 0; i < allSites.length; i++) {
        cartona += `
          <tr>  
      <th scope="row">${i + 1}</th>
      <td>${allSites[i].siteName}</td>
      <td><button class="btn btn-success"onclick="visitBtn(${i})"><i class="fas fa-eye me-2"></i>Visit</button></td>
      <td><button class="btn btn-danger"onclick="deleteBtn(${i})" ><i class="fas fa-trash-alt me-2"></i>Delete</button></td>
    </tr>
   
 `;
    }
    document.getElementById("displaySites").innerHTML = cartona;
}

// deletebtn
function deleteBtn(index){
   allSites.splice(index,1);
  localStorage.setItem("bookmarks",JSON.stringify(allSites)); 
  display();
}

//visit
function visitBtn(index){
var url=allSites[index].siteUrl;
if (!url.startsWith("http://") && !url.startsWith("https://")) {
  url = "https://" + url;
}
window.open(url,"_blank") ///
   
}

 //Regex
 function validateInputs(element){
if(regex[element.id].value.test(element.value)){
    element.classList.add("is-valid");
    element.classList.remove("is-invalid") ;
    element.nextElementSibling.classList.replace("d-block","d-none");
   regex[element.id].isValid=true;
    
}
else{
  element.classList.add("is-invalid") ;
   element.classList.remove("is-valid");
element.nextElementSibling.classList.replace("d-none","d-block");
 regex[element.id].isValid=false;

}
if(element.value==""){
     element.classList.remove("is-invalid") ;
     element.nextElementSibling.classList.replace("d-block","d-none"); 
}
toggleSubmitBtn();
 }



 function toggleSubmitBtn(){
    if( regex.siteName.isValid==true&&regex.siteUrl.isValid==true){
submitBtn.disabled=false;
    }
    else{
       submitBtn.disabled=true;

    }
 }
