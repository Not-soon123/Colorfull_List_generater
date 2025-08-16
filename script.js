function getRandomColor(){
    let letter = "0123456789ABCDEF";
    let color = "#";
    for(let i = 0; i<6; i++){
        color += letter[Math.floor(Math.random()*16)];
    }
    return color;
}

function generateBoxes(){
    let num = document.getElementById('numberInput').value;

    let continer = document.getElementById('continer');
    continer.innerHTML = '';

    for(let i=1; i<=num; i++){
        let box = document.createElement('div');
        box.className = "box";
        box.style.backgroundColor = getRandomColor();

        box.textContent = i;
        continer.appendChild(box);
    }
}