document.getElementById("message").textContent = 'Powered by JS'
console.log("Loaded")

document.querySelector("form").addEventListener('submit', getWeather)
let place = document.getElementById("place")
let container = document.getElementById("container")
async function getWeather(e){
    e.preventDefault();

    let display = place.value
    container.textContent = `You searched for: ${place.value}`

    let api_id = '15666025a67ccfd264802d1474b3c219'
    url =`https://api.openweathermap.org/data/2.5/weather?q=${place.value}&appid=${api_id}`

    let response = await fetch(url)
    let data = await response.json()





    try {
        if (response.ok){
            let name = data.name
            let tempMin = data.main.temp_min
            let tempMax = data.main.temp_max
            let conditions = data.weather[0].main
            let info = [`City: ${name}`, `Max temperature (K): ${tempMax}`, `Min temperature (K): ${tempMin}`, `Conditions: ${conditions}`]
            info.forEach(item =>{

                let innerDisplay = document.createElement('div')
                innerDisplay.textContent = item
                container.append(innerDisplay)
        
            })
        
            // console.log(data)
        }else{
            container.textContent = "Invalid input"
        }
            
    } catch (error) {
        container.textContent = "Error"
    }

}

