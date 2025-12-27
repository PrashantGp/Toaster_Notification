function createToshter(config){
    return function(str){
        let div = document.createElement("div")
        div.textContent = str;
        div.classList=`inline-block ${config.theme==="dark"? "bg-gray-500 text-white": "bg-gray-100 text-black"} px-3 py-y rounded shadow-lg`
        document.querySelector(".parent").appendChild(div)
        setTimeout(()=>{
            document.querySelector(".parent").removeChild(div)

        } ,config.duration*1000)
     }

}
let toster =createToshter({
    positionX:"right",
    positionY:"top",
    theme:"dark",
    duration:3
})
toster("hello")
setTimeout(()=>{
    toster("This is first notification")
} ,2000)
setTimeout(()=>{
    toster("Prashu Created this notification")
} ,2000)
