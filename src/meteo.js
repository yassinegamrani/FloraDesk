const inputMeteo = document.getElementById('inputMeteo')
const meteoButton = document.getElementById('meteoButton')
let latitude;
let longitude
async function getCity(url) {
    try{
        const response = await fetch(url)
        const data  = await response.json()
        // console.log(data);
        
        // console.log(latitude);
        
        if (!data.results || data.results.length === 0) {
            console.log("Ville introuvable");
            return;
        }
        latitude = data.results[0].latitude
        longitude = data.results[0].longitude
        return {latitude , longitude}
            
        
    }catch(error){
        console.log('le erroe de fetch est :',error);
        
    }
    
}





meteoButton.addEventListener('click', async function(){
    // let inputCity = inputMeteo.velue
    console.log(inputMeteo.value);
    let url = `https://geocoding-api.open-meteo.com/v1/search?name=${inputMeteo.value}&count=1`
    let latitudeAndLongitude = await getCity(url)
    // console.log(latitudeAndLongitude);
    if (!latitudeAndLongitude) {
        weatherCondition.classList.add('text-red-600')
        weatherCondition.textContent = "Ville introuvable";
        return;
    }
    getMeteo(latitudeAndLongitude.latitude, latitudeAndLongitude.longitude)
    
})
const weatherCondition = document.getElementById('weatherCondition')
async function getMeteo(latitude, longitude) {
    let url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m&current=temperature_2m,precipitation,weather_code,relative_humidity_2m,cloud_cover,wind_speed_10m`;
    try{
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error("Erreur API");
        }

        const data = await response.json()
        console.log(data);
        

        displayMeteo(data)
        

    }catch(error){
        console.log(error);
        


    }

    
}

async function displayMeteo(data) {

    const windSpeed = document.getElementById('windSpeed');
    const precipitation = document.getElementById('precipitation');
    const meteoTime = document.getElementById('meteoTime');
    const temperature = document.getElementById('temperature');
    const weatherCondition = document.getElementById('weatherCondition')

    windSpeed.textContent = `${data.current.wind_speed_10m} KM/h`;

    precipitation.textContent = `${data.current.precipitation} mm`;

    meteoTime.textContent = data.current.time;

    temperature.textContent = `${data.current.temperature_2m} °C`;
    weatherCondition.classList.remove('text-red-600')

    weatherCondition.textContent =
    wethercondition(data.current.weather_code);
}

function wethercondition(code) {
    if (code === 0 || code === 1) {
        return "Ciel dégagé";
    } 
    else if (code === 2 || code === 3) {
        return "Ciel nuageux";
    } 
    else if (code >= 51 && code <= 82) {
        return "Ciel pluvieux";
    }

    return "Couvert";
    
}


