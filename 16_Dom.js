document.getElementById("demo").innerText = "Hello Sachin";
document.getElementById("demo").style.color = "brown";
document.getElementById("demo").style.backgroundColor = "red";
document.getElementById("demo1").style.color = "blue" ;
document.getElementById("demo1").style.backgroundColor="pink";

function myFunction(){
    Name=prompt("Please enter your name");
    document.getElementById("demo").innerText ="Hello" + Name;

}
myFunction();

function blinkedOrder(){
    console.log(" we have packing your food ");
}
function zomatoOrder(){
    console.log("we have preparing your food ");
}
function orderFood(amount ,callback){
    console.log(`your order processing your order ${amount}`);
    console.log("your order is ready");
    callback();
}

orderFood(500,blinkedOrder);
orderFood(400,zomatoOrder);