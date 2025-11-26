let display = document.getElementById("generator");
let code = document.querySelector(".code");

function colorgenerate(){
    
    
    let r1 = Math.floor(Math.random()*256);
    let g1 = Math.floor(Math.random()*256);
    let b1 = Math.floor(Math.random()*256);
    let a1 = Math.random().toFixed(1);


    let r2 = Math.floor(Math.random()*256);
    let g2 = Math.floor(Math.random()*256);
    let b2 = Math.floor(Math.random()*256);
    let a2 = Math.random().toFixed(1);
    let deg = 135;
    
    let rgba = `linear-gradient(${deg}deg, rgba(${r1}, ${g1}, ${b1}, ${a1}), rgba(${r2}, ${g2}, ${b2}, ${a2}))`;
code.innerHTML=rgba;
display.style.backgroundImage = rgba;
}

