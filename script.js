let imagen = document.getElementById("imagenAkatsuki");
let audio = document.getElementById("audioAkatsuki");
let frase = document.getElementById("frase");

let frases = [
"El arte es una explosión. - Deidara",
"El dolor nos hace crecer. - Pain",
"Las personas viven atadas a lo que creen correcto. - Itachi",
"La guerra trae verdadero cambio. - Obito",
"La verdadera paz requiere sacrificio. - Nagato"
];

imagen.addEventListener("click", function(){

if(audio.paused){
audio.play();
}else{
audio.pause();
}

});

function mostrarFrase(){

let random = Math.floor(Math.random()*frases.length);

frase.textContent = frases[random];

}

