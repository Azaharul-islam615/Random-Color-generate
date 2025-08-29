

function colorGenerator(){
    let r=Math.floor(Math.random()*256)
    let g=Math.floor(Math.random()*256)
    let b=Math.floor(Math.random()*256)
    return `rgb(${r},${g},${b})`
    
}
document.getElementById("GenerateColor").addEventListener("click",function(){
    let color=colorGenerator()
    const code=document.getElementById("color")
    code.style.backgroundColor=color
     const colorCode=document.getElementById("showColorCode")
    colorCode.innerText=color

})
document.getElementById("copicode").addEventListener("click",function(){
   const copycolor=document.getElementById("showColorCode").innerText
    const inputTag=document.createElement("input")
    inputTag.value=copycolor
    document.body.appendChild(inputTag)
    inputTag.select()
    document.execCommand('copy')
    document.body.removeChild(inputTag)

})

