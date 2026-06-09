async function greet(){
    return new Promise((resolve,reject)=>{
        resolve("Hello world");
    });
}

const resp=greet();
resp.then((data)=>{
    console.log(data);
}).catch((err)=>{
    console.log(err);
});

// fetch("https://api.github.com/users")
// .then((response)=>{
//     return response.json();
// }).then((data)=>{
//     console.log(data);
// }).catch((err)=>{
//     console.log(err);
// });

// const response=await fetch("https://api.github.com/users");
// const data=await response.json();
// console.log(data);


async function githubUsers(){
    try{
        const response1=await fetch("https://api.github.com/users");
        const data1=await response1.json();
        console.log(data1);
    }catch(err){
        console.log(err);
    }
}

githubUsers();

console.log("Heloooo");