import { datos } from "../../assets/datos.js";

//console.log(datos);

// Buscando informacion usando FILTER 
//let resultadoFiltro=datos.filter(dato=>dato.artista=="Linkin Park")
//console.log(resultadoFiltro)
//Buscando informacion usando FIND
//let resultadoBusqueda=datos.find(dato=>dato.artista=="Linkin Park")
//console.log(resultadoBusqueda)
//Buscado informacion usando SOME 
//let resultadoSome=datos.some(dato=>dato.artista=="Linkin Park")

//let mapa=datos.map(dato=> dato.reproducciones=100)
//console.log(mapa)


//TRAVERSING
let raiz=document.getElementById("root")

datos.forEach(function(dato){
    let titulo=document.createElement("h1")
    titulo.textContent=dato.titulo
    raiz.appendChild(titulo)
})

datos.forEach(function(dato){
    let columna=document.createElement("div")
    columna.classList.add("col","my-5")

    let tarjeta=document.createElement("div")
    tarjeta.classList.add("card","p-5","shadow")

    let titulo=document.createElement("h3")
    titulo.textContent=dato.titulo

    let artista=document.createElement("h5")
    artista.textContent=dato.artista

    tarjeta.appendChild(titulo)
    tarjeta.appendChild(artista)
    columna.appendChild(tarjeta)
    raiz.appendChild(columna)
    
})