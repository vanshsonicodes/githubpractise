const btn=document.querySelector("#btn");
btn.addEventListener("click",()=>{
    const newel1=document.createElement("message");
    newel1.innerHTML="<h1> FRONTEND === HAMARA END 😭😭😭 <h1>";
    btn.after(newel1);
    newel1.style.color="blue";
    newel1.style.textShadow="12px 12px 12px red";
})

const btn1=document.querySelector("#btn1");

btn1.addEventListener("click",()=>{
    const newel=document.createElement("Div");
    newel.className="my-class";
    newel.style.width="50px";
    newel.style.height="50px";
    newel.style.border="5px solid black";
    newel.style.borderRadius="25px";
    newel.style.backgroundColor="black";
      newel.style.transition="5s";
    newel.style.transform = "translateX(0)";

    btn1.after(newel);

   requestAnimationFrame(() => {
    newel.style.transform = "translateX(85vw)";
   })
})

const api="https://pokeapi.co/api/v2/pokemon?limit=100000";
const element=document.querySelector("#element");

document.addEventListener("DOMContentLoaded",()=>{
fetch(api)
.then((response)=>response.json())
.then((data)=>{
data.results.forEach((pokemon)=>{
  const newel2=document.createElement("li");
  newel2.innerText=pokemon.name;
newel2.style.color="purple";
  element.append(newel2);
})
})
})

const api1="https://dummyjson.com/recipes"
const res=document.querySelector("#resipe");

document.addEventListener("DOMContentLoaded",()=>{
  fetch(api1)
  .then((response)=>response.json())
  .then((data)=>{
data.recipes.forEach((recipe)=>{
  const newel3=document.createElement("div");
  newel3.className="resipe";
  const image=document.createElement("img");
  image.src=recipe.image;
  image.alt=recipe.name;
  
  newel3.append(image);
  res.append(newel3);

})
  })
})

const input=document.querySelector("#input");
const btn4=document.querySelector("#btn4");
const list2=document.querySelector("#list2");

btn4.addEventListener("click",()=>{
const task=input.value;
if (task===""){
  alert("input filed is empty first fill it ");
}
else {
  const list=document.createElement("li");
  list.innerText=task;
  list2.append(list);

  input.value="";
}
})


// time out 

// const btn6 = document.querySelector("#btn6");

// btn6.addEventListener("dblclick", () => {
//   setInterval(()=>{
//  alert("Hello! What's up?");
//   },4000)
// });