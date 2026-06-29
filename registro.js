document.getElementById("registroForm").addEventListener("submit",function(e){

e.preventDefault();

const nombre=document.getElementById("nombre").value;
const correo=document.getElementById("correo").value;
const password=document.getElementById("password").value;

let usuarios=JSON.parse(localStorage.getItem("usuarios")) || [];

let existe=usuarios.find(usuario=>usuario.correo===correo);

if(existe){
alert("Ese correo ya está registrado");
return;
}

usuarios.push({
nombre,
correo,
password
});

localStorage.setItem("usuarios",JSON.stringify(usuarios));

alert("Registro exitoso");

window.location="index.html";

});