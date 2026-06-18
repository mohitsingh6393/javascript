// Immediately Invoked Functin Expressions IIFE
(function chai(){
    // name IIFE
    console.log(`BD CONNECTED`)

})
();
((name) => {
    // simple IIFE
    console.log(`DB CONNECTED Two ${name}`)

})('Mohit')