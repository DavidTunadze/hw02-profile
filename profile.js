// This is my user profile

const userName = "Davit"
const userSurname ="Tunadze";

let userAge = 27;
let isStudent = true;
let lecturesDelivered = 2;

lecturesDelivered += 1;

console.log('*******************************');
console.log('          User Profile         ');
console.log(`user name: ${userName} \nuser surname: ${userSurname} \nuser age: ${userAge} \nstudent: ${isStudent} \nlecture: ${lecturesDelivered}`);
console.log('*******************************');
console.log(`${typeof userName, typeof userSurname} \n${typeof userAge, typeof lecturesDelivered} \n${typeof isStudent}`);