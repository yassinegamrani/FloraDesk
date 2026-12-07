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
    
    getMeteo(latitudeAndLongitude.latitude, latitudeAndLongitude.longitude)
    
})

async function getMeteo(latitude, longitude) {
    let url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m&current=temperature_2m,precipitation,weather_code,relative_humidity_2m,cloud_cover,wind_speed_10m`;
    try{
        const response = await fetch(url)
        const data = await response.json()
        console.log(data);
        displayMeteo(data)
        

    }catch{
        console.log('yassine');
        


    }

    
}
