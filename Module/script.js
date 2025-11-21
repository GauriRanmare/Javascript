import {allUsers,userName} from "./allUsers.js"
import{fruits} from './fruits.js'

console.log(fruits)
console.log(userName)
allUsers().then(res=>console.log(res))

fruits.forEach(ele=>{
    document.querySelector('body').innerHTML+=`
    <h1>${ele}</h1>`
})
