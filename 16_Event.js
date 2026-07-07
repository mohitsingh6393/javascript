// function handleClick(){
    const element = document.getElementById("first");
    element.textContent ="you clicked me";
// }
// function handleClick(){
    // const element = document.getElementById("first");
    // element.textContent ="All the best";
// }


//     const element = document.getElementById("first");
//  element.onclick = function handleClick(){
//     element.textContent = "Strike is Coming";
//         element.style.backgroundColor="pink";
// }

//  element.onclick = function handleClick(){
//    element.textContent = "I am the best";
//  }


// element.addEventListener('click',()=>{
//      element.textContent = "Strike is Coming";
//  })

const child1 = document.getElementById("parent");
child1.addEventListener('click',()=>{
    child1.textContent = "I am clicked";
})