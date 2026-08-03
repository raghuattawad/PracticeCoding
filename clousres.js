function outer(){

    let count = 0

    return function(){
        count++
        console.log(count)
    }
    // count++

}

const fn = outer()
fn()
fn()
//closure retaining access to the count variable after outer() has finished executing.

//2)
const clousrefn = () =>{
let subscribe = "first"

function coder(){
    console.log(subscribe)

}
subscribe ="later"
return coder


}

const returnFnOutp = clousrefn()
returnFnOutp()