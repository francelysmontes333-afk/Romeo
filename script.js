const boton = document.getElementById('boton1');
boton.addEventListener('click', function(){
    boton.style.backgroundColor = "#800000";
    boton.style.color = "white";
});

const boton2 = document.getElementById('boton2');
boton2.addEventListener('click', function() {
    boton2.style.backgroundColor = "#121212";
    boton2.style.color = "white";
});



const btn1 = document.getElementById('boton1');
const btn2 = document.getElementById('boton2');


boton.onclick = function() {
  document.body.style.backgroundColor = ("#D4AF37"); 
};

boton2.onclick = function() {
  document.body.style.backgroundColor = ("#800000");
};

