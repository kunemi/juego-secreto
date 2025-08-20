// let listaGenerica = []
// console.log(listaGenerica)

// let lenguajesDeProgramacion = ["python","javascript","c++","c"]
// lenguajesDeProgramacion.push ("java","ruby","golang")
// console.log(lenguajesDeProgramacion)

// function lenguajesEnOrdenInverso() {
//     for (i =0;i < lenguajesDeProgramacion.length; i++ ) {
//         console.log(lenguajesDeProgramacion[i])
        
//     }
    
// }
// lenguajesEnOrdenInverso()

// function lenguajesOrdenInverso() {
//     for ( let i= lenguajesDeProgramacion.length - 1; i >= 0;i--){
//         console.log (lenguajesDeProgramacion[i])
        
//     }
    
// }
// lenguajesOrdenInverso()

// let ListaDeNumeros= [3,4,6,8] 

// function calcularPromedio() {
    
//     let resultado =  ListaDeNumeros / 4
//     console.log(resultado)

// }
// calcularPromedio()

// function encontrarMayorMenor(lista) {
//   let mayor = lista[0];
//   let menor = lista[0];

//   for (let i = 1; i < lista.length; i++) {
//     if (lista[i] > mayor) {
//       mayor = lista[i];
//     }
//     if (lista[i] < menor) {
//       menor = lista[i];
//     }
//   }

//   console.log('Mayor:', mayor);
//   console.log('Menor:', menor);
// }

// let numeros = [15, 8, 25, 5, 12];
// encontrarMayorMenor(numeros);
// let numeros=[15,20,33]

// function sumaDeTodosLosNumeros(lista){
//   let suma=0
//   for(let i=0;i<numeros.length;i++){
//       suma += numeros[i]
    
//   }
//   console.log ("el resultado de la suma es :", suma)
  

// }
// sumaDeTodosLosNumeros(numeros)

// let  frutas= ["manzana","papa","durazno","sandia"]
// let frutaElegida=("durazno")

// function posicionDelasFrutas(lista){
//   for (i=0;i<frutas.length;i++) {
    
    
  
//     let indice= frutas.indexOf(frutaElegida)
//     console.log("la posicion de esta fruta en la lista es ",indice)
//   }

// }
// posicionDelasFrutas(frutas)

// lista1= [15,23,24,25]
// lista2=[12,13,9,10]

// function sumaDeListas(a,b){
//   return lista1.map((num,index) => num + lista2[index])
// }
//map accede a la lista numero serian los numeros e index la posicion devolviendo otro resultado sin alterar la lista original
// resultado=sumaDeListas(lista1,lista2)
// console.log(resultado)

//  lista1=[3,4,6]

//  function cuadrado(lista){
//  return lista.map((num,index) => num * lista[index])
//   //num usa el numero * lista e index la posicion
//  }
//  resultado=cuadrado(lista1)
//  console.log(resultado)