let meva = ["olma", "nok", "anor", "shaftoli."]
console.log(meva)
let ary = alert("sizning Arrayinigiz 4")

let ery = confirm("Arraydan 1 tasini olib tashlashni istaysizmi")

if(ery == true){
    alert("siznign Arrayingiz soni 3 ta")
    meva.shift()
    console.log(meva)
}else{
    alert("sizning Arrayingiz ozgarishsiz qoldi")
}