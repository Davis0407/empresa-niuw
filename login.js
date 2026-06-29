document.getElementById("loginForm").addEventListener("submit",function(e){

e.preventDefault();

const correo=document.getElementById("correo").value;
const password=document.getElementById("password").value;

let usuarios=JSON.parse(localStorage.getItem("usuarios")) || [];

let usuario=usuarios.find(u=>u.correo===correo && u.password===password);

if(usuario){

localStorage.setItem("sesion",JSON.stringify(usuario));

window.location="panel.html";

}else{

alert("Correo o contraseña incorrectos");

}

});