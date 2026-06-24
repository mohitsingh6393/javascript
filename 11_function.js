// // // function Book()
// // { 
// //     BookName ="Hindi"
// //     BookPrice = "526"
// //     BookAuthor = "Prem Chandra"
// // }
// // // console.log(Book.BookName)


// // function one (){
// //     const username = "Mohit"

// //     function two(){
// //         const website = "you tube"
// //         console.log(username)
// //     }
// //     // console.log(website)
// //     two()
// // }
// // // one()

// // if (true){
// //     const username = "Mohit"
// //     if(username === "Mohit"){
// //         const website = "youtube"
// //         console.log(username  +  website)
// //     }
// //     // console.log(website)
// // }
// // // console.log(username)

// // using function keywords function


// // function greeting(){

// //     console.log("Hello World")
// // }
// // greeting()


// // // using variable function expression


// // const addNumber = function(num1, num2){
// //     return num1 + num2
// // }
// // console.log(addNumber(10,45))



// // // using arrow function

// const addNumber = (n1,n2)=> (n1+n2)

// console.log(addNumber(25,36))


// const squareNumber = (num)=> num*num

// console.log(squareNumber(5))



// function greet(){
//     console.log("Hello Ji, Kaise ho")
// }

// function dance(){
//     console.log("I am dancing");
// }

// function meet(callback){
//     console.log("I am going to meet someone");
//     // dance(); hardcode (Reusable)
//     // code hota jisko marta
//     callback();
//     console.log("I have finished meeting");
// }

// meet(greet);
// meet(dance);











function blinkitOrderPlaced(){
    console.log("We have started packing your Order");
}

function zomatoOrderPlaced(){
    console.log("We have started preparing your food");
}

function payment(amount,callback){
    console.log(`${amount} payment has initilized`)
    console.log("Payment is received");
    callback();

    // GST: Government
    // Rider ko kitna payment dena
    // company ko kitna 
}

payment(500,zomatoOrderPlaced);
payment(300,blinkitOrderPlaced);
