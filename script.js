document.querySelectorAll("button").forEach(button => {

button.addEventListener("click", function(){

const food = this.parentElement.querySelector("h3").textContent;

alert(food + " has been added to your order!");

});

});

window.addEventListener("scroll", function(){

const header = document.querySelector("header");

if(window.scrollY > 50){
header.style.background = "#111";
}
else{
header.style.background = "rgba(0,0,0,.75)";
}

});