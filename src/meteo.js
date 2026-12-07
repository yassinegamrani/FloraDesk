const inputMeteo = document.getElementById('inputMeteo')
const meteoButton = document.getElementById('meteoButton')
let latitude;
let longitude
async function getCity(url) {
    try{
        const response = await fetch(url)
        const data  = await response.json()
        console.log(data);
        
        // console.log(latitude);
        
        if (!data.results || data.results.length === 0) {
            console.log("Ville introuvable");
            return;
        }
        latitude = data.results[0].latitude
        longitude = data.results[0].latitude
        return {latitude , longitude}
            
        
    }catch(error){
        console.log('le erroe de fetch est :',error);
        
    }
    
}





