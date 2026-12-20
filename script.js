let funFactBtn = document.getElementById('fun-fact-button'); 
let factMsg = document.getElementById('fun-fact-msg'); 
funFactBtn.addEventListener("click", showMsg); 
function showMsg(){
    if (factMsg.textContent === "") {
        factMsg.textContent = "I met KAT from this Knicks this summer after we won the championship :)"; 
    }
    else {
        factMsg.textContent = ""; 
    }
}
