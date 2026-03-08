function getValue(myVal:number){
    if(myVal> 5){
        return true
    }
    return "200 OK"
}

function getValue2(myVal:number):string{
    if(myVal> 5){
        //return true
    }
    return "200 OK"
}

function getValue3(myVal:number):boolean {
    if(myVal> 5){
        return true
    }
    //return "200 OK"
    return false
}

const getHello = (s:string):string =>{
    return ""
}

//const heros = ["thor","spiderman","ironman"]
const heros = [1,2,3]

heros.map(hero =>{
    return `hero is ${hero}`
})

heros.map((hero):string =>{
    return `hero is ${hero}`
})

