document.getElementById("message").textContent = 'This js JS'
console.log("Loaded")

document.getElementById("submit").addEventListener('click', getWeather)
let place = document.getElementById("place")
let container = document.getElementById("container")
async function getWeather(){
    let display = place.value
    // let innerDisplay = document.createElement('div')
    container.textContent = `You searched for: ${place.value}`

    // container.append(innerDisplay)
    let api_id = '15666025a67ccfd264802d1474b3c219'
    url =`https://api.openweathermap.org/data/2.5/weather?q=${place.value}&appid=${api_id}`

    let response = await fetch(url)
    let data = await response.json()

    console.log(data.main)
}

gi