 
const ciudades = [
    { id:1,
      capital: "Rio de Janeiro",
      img: "rio_de_janeiro.jpg", 
      temperatura: 26, 
      estado: "Parcialmente nublado",
      icono: "🌥️", 
      pronosticoSemanal: [
        {dia : "Lunes" ,    min: 18, max: 24, estado:"Parcialmente nublado 🌥️"},  
        {dia : "Martes" ,   min: 15, max: 23, estado:"Parcialmente Nublado 🌥️"},
        {dia : "Miércoles", min: 17, max: 30, estado:"Soleado 🌞"},
        {dia : "Jueves" ,   min: 16, max: 32, estado:"Soleado 🌞"},
        {dia : "Viernes" ,  min: 15, max: 33, estado:"Soleado 🌞"},
        {dia : "Sábado" ,   min: 16, max: 31, estado:"Soleado 🌞"},
        {dia : "Domingo" ,  min: 16, max: 30, estado:"Soleado 🌞"}]},
    
    { id:2,
      capital: "Buenos Aires", 
      img: "buenos_aires.jpg", 
      temperatura: 28, 
      estado: "Soleado", 
      icono: "🌞", 
      pronosticoSemanal : [
        {dia : "Lunes" ,    min: 10, max: 25, estado:"Parcialmente soleado  🌤️"},  
        {dia : "Martes" ,   min: 9, max: 20, estado:"Parcialmente nublado 🌥️"},
        {dia : "Miércoles", min: 8, max: 15, estado:"Parcialmente nublado 🌥️"},
        {dia : "Jueves" ,   min: 7, max: 16, estado:"Chubascos 🌦️"},
        {dia : "Viernes" ,  min: 5, max: 15, estado:"Lluvias ☔"},
        {dia : "Sábado" ,   min: 5, max: 16, estado:"Lluvias ☔"},
        {dia : "Domingo" ,  min: 8, max: 20, estado:"Parcialmente nublado 🌥️"}]},
    
    
     {id:3,
      capital: "Santiago", 
      img: "santiago.jpg", 
      temperatura: 25, 
      estado: "Nublado", 
      icono: "☁️",
      pronosticoSemanal : [
        {dia : "Lunes" ,    min: 8, max: 25, estado:"Parcialmente nublado 🌥️"},  
        {dia : "Martes" ,   min: 7, max: 23, estado: "Parcialmente Nublado 🌥️"},
        {dia : "Miércoles", min: 8, max: 28, estado:"Soleado  🌞"},
        {dia : "Jueves" ,   min: 10, max: 30, estado:"Soleado 🌞"},
        {dia : "Viernes" ,  min: 8, max: 27, estado:"Parcialmente soleado  🌤️"},
        {dia : "Sábado" ,   min: 5, max: 26, estado:"Parcialmente Soleado 🌤️"},
        {dia : "Domingo" ,  min: 8, max: 28, estado: "Parcialmente Soleado 🌤️"}]},

          
    { id:4,
      capital: "Lima", 
      img: "lima.jpg", 
      temperatura: 27, 
      estado: "Soleado", 
      icono: "🌞", 
      pronosticoSemanal : [
        {dia : "Lunes" ,    min: 8,  max: 23, estado:"Parcialmente soleado 🌤️"},  
        {dia : "Martes" ,   min: 7,  max: 22, estado: "Parcialmente nublado 🌥️"},
        {dia : "Miércoles", min: 8,  max: 21, estado:"Parcialmente nublado 🌥️"},
        {dia : "Jueves" ,   min: 10, max: 20, estado:"Chubascos  🌦️"},
        {dia : "Viernes" ,  min: 8,  max: 20, estado:"Lluvias  ☔"},
        {dia : "Sábado" ,   min: 5,  max: 17, estado:"Lluvias ☔"},
        {dia : "Domingo" ,  min: 8,  max: 20, estado: "Parcialmente nublado 🌥️"}]},

    { id:5,
      capital: "La Paz", 
      img: "lapaz.jpg", 
      temperatura: 29, 
      estado: "Soleado", 
      icono: "🌞", 
      pronosticoSemanal : [
        {dia : "Lunes" ,    min: 8,  max: 23, estado:"Parcialmente soleado 🌤️"},  
        {dia : "Martes" ,   min: 7,  max: 22, estado:"Parcialmente nublado 🌥️"},
        {dia : "Miércoles", min: 8,  max: 21, estado:"Parcialmente nublado 🌥️"},
        {dia : "Jueves" ,   min: 10, max: 20, estado:"Chubascos  🌦️"},
        {dia : "Viernes" ,  min: 8,  max: 20, estado:"Lluvias  ☔"},
        {dia : "Sábado" ,   min: 5,  max: 17, estado:"Lluvias ☔"},
        {dia : "Domingo" ,  min: 8,  max: 20, estado:"Parcialmente nublado 🌥️"}]},
      
    { id:6,
      capital: "Montevideo", 
      img: "montevideo.jpg", 
      temperatura: 18, 
      estado: "Parcialmente nublado", 
      icono: "🌥️", 
      pronosticoSemanal : [
        {dia : "Lunes" ,    min: 3,  max: 18, estado:"Parcialmente nublado 🌥️"},  
        {dia : "Martes" ,   min: 5,  max: 22, estado:"Parcialmente Nublado  🌥️"},
        {dia : "Miércoles", min: 8,  max: 28, estado:"Soleado 🌞"},
        {dia : "Jueves" ,   min: 10, max: 26, estado:"Soleado 🌞"},
        {dia : "Viernes" ,  min: 8,  max: 24, estado:"Parcialmente soleado 🌤️"},
        {dia : "Sábado" ,   min: 5,  max: 23, estado:"Parcialmente Soleado 🌤️"},
        {dia : "Domingo" ,  min: 8,  max: 24, estado:"Parcialmente Soleado 🌤️"}]},
 
    { id:7,
      capital: "Asunción", 
      img: "asuncion.jpg", 
      temperatura: 29, 
      estado: "Soleado", 
      icono: "🌞", 
      pronosticoSemanal : [
        {dia : "Lunes" ,    min: 6, max: 25, estado:"Parcialmente soleado🌤️"},  
        {dia : "Martes" ,   min: 5, max: 23, estado: "Parcialmente nublado🌥️"},
        {dia : "Miércoles", min: 8, max: 20, estado:"Parcialmente nublado 🌥️"},
        {dia : "Jueves" ,   min: 7, max: 21, estado:"Chubascos 🌦️"},
        {dia : "Viernes" ,  min: 8, max: 18, estado: "Lluvias ☔"},
        {dia : "Sábado" ,   min: 5, max: 15, estado:"Lluvias  ☔"},
        {dia : "Domingo" ,  min: 8, max: 17, estado: "Parcialmente nublado 🌥️"}]},
    
    { id:8,
      capital: "Quito", 
      img: "quito.jpg", 
      temperatura: 25, 
      estado: "Parcialmente nublado", 
      icono: "🌥️",
      pronosticoSemanal : [
        {dia : "Lunes" ,    min: 6, max: 25, estado:"Parcialmente nublado 🌥️"}, 
        {dia : "Lunes" ,    min: 6, max: 25, estado:"Parcialmente nublado 🌥️"}, 
        {dia : "Martes" ,   min: 5, max: 23, estado:"Parcialmente Nublado 🌥️"}, 
        {dia : "Miércoles", min: 8, max: 20, estado:"Soleado 🌞"}, 
        {dia : "Jueves" ,   min: 7, max: 21, estado:"Soleado 🌞"}, 
        {dia : "Viernes" ,  min: 8, max: 18, estado:"Parcialmente soleado 🌤️"},
        {dia : "Sábado" ,   min: 5, max: 15, estado: "Parcialmente Soleado 🌤️"}, 
        {dia : "Domingo" ,  min: 8, max: 17, estado:"Parcialmente Soleado 🌤️" }]},
     
    { id:9,
      capital: "Caracas", 
      img: "caracas.jpg", 
      temperatura: 23, 
      estado: "Parcialmente nublado", 
      icono: "🌥️", 
      pronosticoSemanal : [
        {dia : "Lunes" ,    min: 6, max: 25, estado:"Parcialmente nublado 12 C°🌥️"},
        {dia : "Martes" ,   min: 5, max: 23, estado:"Parcialmente Nublado 15 C° 🌥️"},
        {dia : "Miércoles", min: 8, max: 20, estado:"Soleado 🌞",},
        {dia : "Jueves" ,   min: 7, max: 21, estado:"Soleado 🌞",},
        {dia : "Viernes" ,  min: 8, max: 18, estado:"Parcialmente soleado 🌤️"},
        {dia : "Sábado" ,   min: 5, max: 15, estado:"Parcialmente Soleado 🌤️"},
        {dia : "Domingo" ,  min: 8, max: 17, estado:"Parcialmente Soleado 🌤️"}]},
        
    { id:10,
      capital: "Bogotá", 
      img: "bogota.jpg", 
      temperatura: 25, 
      estado: "Parcialmente nublado", 
      icono: "🌥️",
      pronosticoSemanal : [
        {dia : "Lunes" ,    min: 6, max: 25, estado:"Parcialmente Nublado 🌥️"},
        {dia : "Martes" ,   min: 5, max: 23, estado:"Parcialmente Nublado 🌥️"},
        {dia : "Miércoles", min: 8, max: 20, estado:"Soleado 🌞",},
        {dia : "Jueves" ,   min: 7, max: 21, estado:"Soleado 🌞",},
        {dia : "Viernes" ,  min: 8, max: 18, estado:"Parcialmente soleado 🌤️"},
        {dia : "Sábado" ,   min: 5, max: 15, estado:"Parcialmente Soleado 🌤️"},
        {dia : "Domingo" ,  min: 8, max: 17, estado:"Parcialmente Soleado 🌤️"}]},  
  
    
    ]
console.log (ciudades)
     
  
//insertando tarjetas en HTML
let contenedor = document.getElementById("clima_container")
let galeryModal= document.getElementById("modal_container")
let title=document.getElementById("modal-title")
let tarjetas = "";

const mostrarTarjeta =()=>{
ciudades.forEach((ciudad)=>{
  tarjetas+=
   
    `
    <div class="col-md-4" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="infModal(${ciudad.id})">
       
            <div class="card shadow-lg mt-5">
              <img src="./assets/img/${ciudad.img}" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title ">${ciudad.capital}</h5>
                <h6 class="card-title " > ${ciudad.estado}</h6>
                <h6 class="card-title" >Temperatura ${ciudad.temperatura}°C       ${ciudad.icono}</h6>
                               
                </div>
              </div>
            </div>
         
         `
        
  })
  contenedor.innerHTML = tarjetas
 
  }

  mostrarTarjeta()
  
  const infModal=(id) => {
    console.log ("me ejecuto")
   let ciudad=ciudades.find((ciudad)=>ciudad.id === id) 
 
    let modalHtlm = "";
    ciudad.pronosticoSemanal.forEach((item)=>{
      modalHtlm +=
      `<div class="shadow-lg p-3 md-5 bg-body-tentiary rounded">
                  <p class="fw-bold">${item.dia}</p>
                  <p class="text-center">${item.estado}</p>
                  <div>
                    <span class="text-muted">${item.min}°</span>
                    <span class="text-muted">${item.max}</span>
                    <span class="text-muted">${item.estado}</span>
                  </div>
                </div>`

    })
  
    galeryModal.innerHTML = modalHtlm
    title.innerHTML=(ciudad.capital)
  }

 

  /*(".btn-primary").click(function () {
    let temperatura = $(this).data("temperatura")
    let imagen = $(this).data("image")
    let temp_lu = $(this).data("lun")
    let temp_ma = $(this).data("mar")
    let temp_mi = $(this).data("mie")
    let temp_ju = $(this).data("jue")
    let temp_vi = $(this).data("vie")
    let temp_sa = $(this).data("sab")
    let temp_do = $(this).data("dom")
    let ciud = $(this).data("ciu")

    (".modal-body").html(
      `
      <p class="fs-4">${ciud}</p>
      <img src="./assets/img/${imagen}"  class="img-fluid mb-5" alt="" >
      <div class= "container">
      <div class="row justify-content-between shadow-lg">
      <div>
      <p class="col-md-4 border border-5 fs-5">Lunes     : ${temp_lu}</p> 
      <p class="col-md-4 border border-5 fs-5 ">Martes    : ${temp_ma}</p>
      <p class="col-md-4 border border-5 fs-5">Miércoles : ${temp_mi}</p>
      <p class="col-md-4 border border-5 fs-5">Jueves     : ${temp_ju}</p>
      <p class="col-md-4 border border-5 fs-5 ">Viernes   : ${temp_vi}</p>
      <p class="col-md-4 border border-5 fs-5">Sábado    : ${temp_sa}</p>
      <p class="col-md-4 border border-5 fs-5">Domingo   : ${temp_do}</p>
      <div/>
      <div/>
       `
    )
  })*/
