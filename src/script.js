let urlpRroduct = '/data/plants.json'
async function getProduct(URL) {
  try{
    let response = await fetch(URL)
    let data = await response.json()
    console.log(data.plants);
    
    return data.plants

  }catch (error){
    return "error dans fetchi data",error
  }
} 


const myDialog = document.getElementById('myDialog')
const ajoutPlant = document.getElementById('ajoutPlant')
ajoutPlant.addEventListener('click', function(){
  myDialog.showModal()
})


