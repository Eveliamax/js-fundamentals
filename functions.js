function SayHello(){
    return"Hello World";
}
//the () tell the function to execute

//functions with parameter 
function SayHello(name){
    return "Hello" + name;
}
let greeting = SayHello(Jane);

 function fullname( firstname, lastname){
    return firstname +" " + lastname;

 }
 let name=fullname("Jane" , "Kariamiti") ;

 //afunction expression is a function that is stored in a variable
 const add = function(a, b) {return a + b;};
 /*the function is 
 stored inside the variable add
 so it doesnt need a function name,
 you simply call the variable name*/
 let z = add(5,7);
 //when a function is storedin a variable,the variable can be used as a function
  
 const Salamu = function(){
    return ('Hello World');
 };

console.log( Salamu());
//arrow function
// shortens by removing function,return
 const greetings = () => "Hello there";//usizoee kutoa curly brackets,sometimes they are needed
 // arrow functions with parameters
 const Myfuncion =(a,b)=> {return a*b};
 



