let lightImg = document.getElementById('img1');
let btnOn = document.querySelector('.btn1');
let btnOff = document.querySelector('.btn2');

function onBlub() {
  lightImg.src = 'Screenshot.png'; 
}

function ofBlub() {
  lightImg.src = 'ss2.png'; 
}


btnOn.addEventListener('click', onBlub);
btnOff.addEventListener('click', ofBlub);
