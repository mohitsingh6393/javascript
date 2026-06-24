const newElement = document.createElement("h2");
newElement.textContent = "Strike is coming";
newElement.id = "second";


// select element
const element = document.getElementById("first");
// element.after(newElement);
element.after(newElement);



const newElement2 = document.createElement("h3");
newElement2.textContent ="coming soon july";
newElement2.id = "third";

const element1 = document.getElementById("second");
element1.before(newElement2);



// newElement2.className = "july";
// newElement2.className += "  august";

newElement2.classList.add("july");
newElement2.classList.add("august");

// newElement2.classList.remove("august");




newElement2.style.color ="pink";
newElement2.style.backgroundColor = "blue";
newElement2.style.fontSize = "20px";
newElement2.setAttribute("Hello","ji");

element1.before(newElement2);

console.log(newElement2.getAttribute("Hello","ji"));



// const list1 = document.createElement("li");
// list1.textContent="Apple";



// const list2 = document.createElement("li");
// list2.textContent="Mango";

// const list3 = document.createElement("li");
// list3.textContent="Banana";


// const list4 = document.createElement("li");
// list4.textContent="Orange";




const arr = ["ram","shyam","Mohit","sachin","pradeep","Amit"]


// const unorderElement=document.getElementById("listing")

// for(let name of arr){
//     const list = document.createElement("li");
//     list.textContent=name;
//   unorderElement.append(list);
// }

// unorderElement.append(list1,list2); 
// unorderElement.prepend(list3,list4)



// using fragment
const unorderElement=document.getElementById("listing");

const fragment = document.createDocumentFragment();

for(let name of arr){
    const list  = document.createElement("li");
    list.textContent=name;
    fragment.append(list);
}
unorderElement.append(fragment);


const s1 = document.getElementById("first");
s1.remove();


// old method


const month = document.getElementById("ten");


const lister = document.createElement("li");

// lister.textContent = "<img src='https://plus.unsplash.com/premium_photo-1689530775582-83b8abdb5020?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmFuZG9tJTIwcGVyc29ufGVufDB8fDB8fHww&fm=jpg&q=60&w=3000'>";

 lister.innerHTML = "<img src='https://plus.unsplash.com/premium_photo-1689530775582-83b8abdb5020?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmFuZG9tJTIwcGVyc29ufGVufDB8fDB8fHww&fm=jpg&q=60&w=3000'>"



month.prepend(lister);
month.insertAdjacentElement("afterend",lister)