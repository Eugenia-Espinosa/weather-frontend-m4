
const ciudades = [
  {
    id: 1,
    capital: "Rio de Janeiro",
    img: "rio_de_janeiro.jpg",
    temperatura: 26,
    estado: "Nublado",
    icono: "🌥️",
    pronosticoSemanal: [
      { dia: "Lunes", min: 18, max: 24, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Martes", min: 15, max: 23, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Miércoles", min: 17, max: 30, estado: "Soleado", icpro: " 🌞" },
      { dia: "Jueves", min: 16, max: 32, estado: "Soleado", icpro: " 🌞" },
      { dia: "Viernes", min: 15, max: 33, estado: "Soleado", icpro: "🌞" },
      { dia: "Sábado", min: 16, max: 31, estado: "Soleado", icpro: " 🌞" },
      { dia: "Domingo", min: 16, max: 30, estado: "Soleado", icpro: " 🌞" }]
  },

  {
    id: 2,
    capital: "Buenos Aires",
    img: "buenos_aires.jpg",
    temperatura: 28,
    estado: "Soleado",
    icono: "🌞",
    pronosticoSemanal: [
      { dia: "Lunes", min: 10, max: 25, estado: "Nublado", icpro: "🌤️" },
      { dia: "Martes", min: 9, max: 20, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Miércoles", min: 8, max: 15, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Jueves", min: 7, max: 16, estado: "Chubascos", icpro: " 🌦️" },
      { dia: "Viernes", min: 5, max: 15, estado: "Lluvias", icpro: " ☔" },
      { dia: "Sábado", min: 5, max: 16, estado: "Lluvias", icpro: " ☔" },
      { dia: "Domingo", min: 8, max: 20, estado: "Nublado", icpro: " 🌥️" }]
  },


  {
    id: 3,
    capital: "Santiago",
    img: "santiago.jpg",
    temperatura: 25,
    estado: "Nublado",
    icono: "☁️",
    pronosticoSemanal: [
      { dia: "Lunes", min: 8, max: 25, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Martes", min: 7, max: 23, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Miércoles", min: 8, max: 28, estado: "Soleado", icpro: "  🌞" },
      { dia: "Jueves", min: 10, max: 30, estado: "Soleado", icpro: " 🌞" },
      { dia: "Viernes", min: 8, max: 27, estado: "Nublado", icpro: "  🌤️" },
      { dia: "Sábado", min: 5, max: 26, estado: "Nublado", icpro: " 🌤️" },
      { dia: "Domingo", min: 8, max: 28, estado: "Nublado", icpro: " 🌤️" }]
  },


  {
    id: 4,
    capital: "Lima",
    img: "lima.jpg",
    temperatura: 27,
    estado: "Soleado",
    icono: "🌞",
    pronosticoSemanal: [
      { dia: "Lunes", min: 8, max: 23, estado: "Nublado", icpro: " 🌤️" },
      { dia: "Martes", min: 7, max: 22, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Miércoles", min: 8, max: 21, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Jueves", min: 10, max: 20, estado: "Chubascos", icpro: "  🌦️" },
      { dia: "Viernes", min: 8, max: 20, estado: "Lluvias", icpro: "  ☔" },
      { dia: "Sábado", min: 5, max: 17, estado: "Lluvias", icpro: " ☔" },
      { dia: "Domingo", min: 8, max: 20, estado: "Nublado", icpro: " 🌥️" }]
  },

  {
    id: 5,
    capital: "La Paz",
    img: "lapaz.jpg",
    temperatura: 29,
    estado: "Soleado",
    icono: "🌞",
    pronosticoSemanal: [
      { dia: "Lunes", min: 8, max: 23, estado: "Nublado", icpro: " 🌤️" },
      { dia: "Martes", min: 7, max: 22, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Miércoles", min: 8, max: 21, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Jueves", min: 10, max: 20, estado: "Chubascos", icpro: "  🌦️" },
      { dia: "Viernes", min: 8, max: 20, estado: "Lluvias", icpro: "  ☔" },
      { dia: "Sábado", min: 5, max: 17, estado: "Lluvias", icpro: " ☔" },
      { dia: "Domingo", min: 8, max: 20, estado: "Nublado", icpro: " 🌥️" }]
  },

  {
    id: 6,
    capital: "Montevideo",
    img: "montevideo.jpg",
    temperatura: 18,
    estado: "Nublado",
    icono: "🌥️",
    pronosticoSemanal: [
      { dia: "Lunes", min: 3, max: 18, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Martes", min: 5, max: 22, estado: "Nublado", icpro: "  🌥️" },
      { dia: "Miércoles", min: 8, max: 28, estado: "Soleado", icpro: " 🌞" },
      { dia: "Jueves", min: 10, max: 26, estado: "Soleado", icpro: " 🌞" },
      { dia: "Viernes", min: 8, max: 24, estado: "Nublado", icpro: " 🌤️" },
      { dia: "Sábado", min: 5, max: 23, estado: "Nublado", icpro: " 🌤️" },
      { dia: "Domingo", min: 8, max: 24, estado: "Nublado", icpro: " 🌤️" }]
  },

  {
    id: 7,
    capital: "Asunción",
    img: "asuncion.jpg",
    temperatura: 29,
    estado: "Soleado",
    icono: "🌞",
    pronosticoSemanal: [
      { dia: "Lunes", min: 6, max: 25, estado: "Nublado", icpro: "🌤️" },
      { dia: "Martes", min: 5, max: 23, estado: "Nublado", icpro: "🌥️" },
      { dia: "Miércoles", min: 8, max: 20, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Jueves", min: 7, max: 21, estado: "Chubascos", icpro: " 🌦️" },
      { dia: "Viernes", min: 8, max: 18, estado: "Lluvias", icpro: " ☔" },
      { dia: "Sábado", min: 5, max: 15, estado: "Lluvias", icpro: "  ☔" },
      { dia: "Domingo", min: 8, max: 17, estado: "Nublado", icpro: " 🌥️" }]
  },

  {
    id: 8,
    capital: "Quito",
    img: "quito.jpg",
    temperatura: 25,
    estado: "Nublado",
    icono: "🌥️",
    pronosticoSemanal: [
      { dia: "Lunes", min: 6, max: 25, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Lunes", min: 6, max: 25, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Martes", min: 5, max: 23, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Miércoles", min: 8, max: 20, estado: "Soleado", icpro: " 🌞" },
      { dia: "Jueves", min: 7, max: 21, estado: "Soleado", icpro: " 🌞" },
      { dia: "Viernes", min: 8, max: 18, estado: "Nublado", icpro: " 🌤️" },
      { dia: "Sábado", min: 5, max: 15, estado: "Nublado", icpro: " 🌤️" },
      { dia: "Domingo", min: 8, max: 17, estado: "Nublado", icpro: " 🌤️" }]
  },

  {
    id: 9,
    capital: "Caracas",
    img: "caracas.jpg",
    temperatura: 23,
    estado: "Nublado",
    icono: "🌥️",
    pronosticoSemanal: [
      { dia: "Lunes", min: 6, max: 25, estado: "Nublado", icpro: "🌥️" },
      { dia: "Martes", min: 5, max: 23, estado: "Nublado", icpro: "🌥️" },
      { dia: "Miércoles", min: 8, max: 20, estado: "Soleado", icpro: " 🌞" },
      { dia: "Jueves", min: 7, max: 21, estado: "Soleado", icpro: " 🌞" },
      { dia: "Viernes", min: 8, max: 18, estado: "Nublado", icpro: " 🌤️" },
      { dia: "Sábado", min: 5, max: 15, estado: "Nublado", icpro: " 🌤️" },
      { dia: "Domingo", min: 8, max: 17, estado: "Nublado", icpro: " 🌤️" }]
  },

  {
    id: 10,
    capital: "Bogotá",
    img: "bogota.jpg",
    temperatura: 25,
    estado: "Nublado",
    icono: "🌥️",
    pronosticoSemanal: [
      { dia: "Lunes", min: 6, max: 25, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Martes", min: 5, max: 23, estado: "Nublado", icpro: " 🌥️" },
      { dia: "Miércoles", min: 8, max: 20, estado: "Soleado", icpro: " 🌞" },
      { dia: "Jueves", min: 7, max: 21, estado: "Soleado", icpro: " 🌞" },
      { dia: "Viernes", min: 8, max: 18, estado: "Nublado", icpro: " 🌤️" },
      { dia: "Sábado", min: 5, max: 15, estado: "Nublado", icpro: " 🌤️" },
      { dia: "Domingo", min: 8, max: 17, estado: "Nublado", icpro: " 🌤️" }]
  },


]
console.log(ciudades)


//insertando tarjetas en HTML

let contenedor = document.getElementById("clima_container")
let galeryModal = document.getElementById("modal_container")
let title = document.getElementById("modal-title")
let estadoMayor = document.getElementById("estado_semana")
let tarjetas = "";

const mostrarTarjeta = () => {
  ciudades.forEach((ciudad) => {
    let max = ciudad.pronosticoSemanal.map((item) => item.max)
    let min = ciudad.pronosticoSemanal.map((item) => item.min)

    tarjetas +=

      `
    <div class="col-md-4" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="infModal(${ciudad.id})">
       
            <div class="card shadow-lg mt-5">
              <img src="./assets/img/${ciudad.img}" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title ">${ciudad.capital}</h5>
                <h6 class="card-title " > ${ciudad.estado}</h6>
                <h2 class="card-title "> ${ciudad.icono}</h2>
                <h6 class="card-title " >Temperatura Actual ${ciudad.temperatura}°C</h6>
                <h6 class="card-title " >Temperatura Mínima de la Semana  ${Math.min(...min)}°C</h6>
                <h6 class="card-title " >Temperatura Máxima de la Semana  ${Math.max(...max)}°C</h6>              
                </div>
              </div>
            </div>
         
         `

  })
  contenedor.innerHTML = tarjetas

}

mostrarTarjeta()

const infModal = (id) => {

  let ciudad = ciudades.find((ciudad) => ciudad.id === id)
  let modalHtlm = "";
  ciudad.pronosticoSemanal.forEach((item,index) => {

    modalHtlm +=

      `<div class="shadow-lg p-4 md-5 bg-body-tentiary rounded ">
                  <h4 class="fw-bold text-center">${item.dia}</h4>
                  <p class="text-center">${item.estado}</p>
                  <h2 class="text-center">${item.icpro}</h2>
                  <div>
                    <p class="text-muted">Mímima ${item.min}°C </p>
                    <p class="text-muted">Máxima ${item.max}°C</p>
                    <p class="text-muted">Promedio ${(item.max + item.min) / 2}°C</p>
                  </div>
        </div>`

  

  
  })
  
  galeryModal.innerHTML = modalHtlm
  title.innerHTML = (ciudad.capital)
  
}


