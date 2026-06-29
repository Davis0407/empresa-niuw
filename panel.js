let usuario=JSON.parse(localStorage.getItem("sesion"));

if(!usuario){

window.location="index.html";

}

document.getElementById("bienvenida").innerHTML="Bienvenido, "+usuario.nombre;

function cerrarSesion(){

localStorage.removeItem("sesion");

window.location="index.html";

}