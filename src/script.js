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


async function displayProduct() {
  const productContainer = document.getElementById('productContainer')
  
  productContainer.innerHTML =''
  
  const data = await getProduct(urlpRroduct)
  data.forEach((product)=>{
    
    productContainer.innerHTML+=`<article class=" border-2 border-black rounded-[12px] ">
            <img src="${product.image}" alt="${product.name}" class="w-[100%] h-[230px] rounded-[12px]" />
            <div>
              <div class="flex justify-between">
                <div>
                  <h2>${product.name}</h2>
                  <p>${product.scientificName}</p>
                </div>
                <span>${product.category}</span>
              </div>
  
              <dl>
                <div class="flex justify-around">
                  <div>
                    <dt>Exposition</dt>
                    <dd>${product.exposition}</dd>
                  </div>
                  <div>
                    <dt>Arrosage</dt>
                    <dd>${product.watering}</dd>
                  </div>
                </div>
                <br>
                <div class="flex justify-around">
                  <div >
                    <dt>Quantité</dt>
                    <dd>${product.quantity}</dd>
                  </div>
                  <div>
                    <dt>Prix unitaire</dt>
                    <dd>${product.price}</dd>
                  </div>
                </div>
              </dl>
              <br>
              <div class="flex justify-around ">
                <button type="button" class="bg-orange-500 border-2">Modifier</button>
                <button type="button" class="bg-red-500 border-2">Suprimer</button>
              </div>
            </div>
          </article>`
  })
  
  

}
displayProduct()


async function displayDashbord() {
  const productLength = document.getElementById('productLength')
  let prixTotal = 0
  const data = await getProduct(urlpRroduct)
  data.forEach((product)=>{
    prixTotal+=product.price
  })
  productLength.textContent=`${data.length} Unit`
  productTotale.textContent = `${prixTotal * data.length} DH`
  displayReferance(data)
}
displayDashbord()



function displayReferance(data){
  const categorieLength = document.getElementById('categorieLength')
  const productTotale = document.getElementById('productTotale')

  let categoriesPicked = []
  const onePerCategory  = data.filter(item=>{
    if(!categoriesPicked.includes(item.category)){
      categoriesPicked.push(item.category)
      return true
    }return false
  })
  categorieLength.textContent=`${categoriesPicked.length} de categories`
  console.log(onePerCategory)
  let prixTotal = 0


  data.forEach((product)=>{
    prixTotal+=product.quantity*product.price
  })

  productTotale.textContent=`${prixTotal} DH`
}