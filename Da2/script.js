let a = [1,2,3,4,5];
let e =[...a,6,7,8];
console.log(a);

let s ="video";      let d = "book";
[s,d] = [d,s];

console.log(s,d);

function q(...params) {
    console.log(Math.min(...params));
    console.log(Math.max(...params));
}

q(1,2,3,4,5,6,7,8,9,10);

function namee(o, t) {
    if (arguments.length> arguments.callee.length) 
        throw new Error("no")
}
namee(1,2);
// namee(1,2,3);
// namee(1,2,3,4);

function bb(op, ...rest) {
    // let r = 0;   let arr =  [];
    if (arguments.length === 0) 
        throw new Error("no")

    if (!rest.every(e => typeof e === "number"))
        throw new Error(" numbers");

    return eval(rest.join(op));
}

console.log(bb("+" , 1,2,3,4,5,6,7,8,9))

function nameqq(...p) {
    return p.reverse();
}

console.log(nameqq(1,2,3,4,5,6,7,8,9))