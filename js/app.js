// Search Products

const searchInput = document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup",function(){

const value=this.value.toLowerCase();

const cards=document.querySelectorAll(".product-card");

cards.forEach(card=>{

const title=card.querySelector("h3").textContent.toLowerCase();

if(title.includes(value)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});

}

// Add to Cart

const buttons=document.querySelectorAll(".product-card button");

buttons.forEach(btn=>{

btn.addEventListener("click",()=>{

alert("✅ Product added to cart successfully!");

});

});