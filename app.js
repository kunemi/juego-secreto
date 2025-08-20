let numeroSecreto=0
let intentos=0
let listaNumerosSorteados = []
let numeromaximo= 10


function asignarTexto(elemento,texto){
    let ElementoHtml = document.querySelector(elemento);
    ElementoHtml.innerHTML = texto;
    return
}

function VerificarIntento(){
    let NumeroUsuario=parseInt(document.getElementById("numero").value);
    
    
    if (numeroSecreto===NumeroUsuario){
        asignarTexto("p",`acertaste en ${intentos} ${(intentos===1) ? "vez" : "veces" }` )
        document.getElementById("reiniciar").removeAttribute("disabled")
        }   else{
            if(numeroSecreto<NumeroUsuario){
                asignarTexto("p","el numero es menor");
            }
            else {
            asignarTexto("p","el numero es mayor")}
            }
            limpiarcaja()
         intentos++;
         return
         console.log(intentos)
        }
    
function limpiarcaja(){
    document.querySelector("#numero").value=""}
    

    
  
function generaNumeroAleatorio() {
    let NumeroGenerado = Math.floor(Math.random()*numeromaximo)+1
    console.log(NumeroGenerado)
    console.log(listaNumerosSorteados)
    // la idea es hacer que el nuemro generado ingrese a la lista y no pueda volver a salir 
    if (listaNumerosSorteados.length ==numeromaximo){
        asignarTexto ("p","ganaste el juego")

    }
    else{
        if (listaNumerosSorteados.includes(NumeroGenerado)) {
        return generaNumeroAleatorio()
        }
            else{
            listaNumerosSorteados.push(NumeroGenerado)
            return NumeroGenerado

            }
    
         }   
        }
function condicionesIniciales(){
    asignarTexto("h1","juego del numero secreto")
    asignarTexto("p",`ingresa un numero del 1 al ${numeromaximo}`)
    numeroSecreto=generaNumeroAleatorio()
    intentos=1;
}



function reiniciarJuego(){
    //limpiar la caja
    limpiarcaja()
    //indicar mensaje de inicio
    condicionesIniciales()
    //generar nuevo numero aleatorio
    //desahibilitar boton de nuevo juego
    //contar nuevamente los intentos
    document.querySelector("#reiniciar").setAttribute("disabled","true")
    


}
condicionesIniciales()