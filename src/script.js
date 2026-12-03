let urlpRroduct = 'data/plants.json'
let plants = [];
async function getProduct() {
  try{
    let response = await fetch(urlpRroduct)
    let data = await response.json()
    plants = data.plants;

  }catch (error){
    return "error dans fetchi data",error
  }
} 
async function initApp() {
  await getProduct();

  displayProduct(plants);

  displayDashbord();

  getInputsData();
}


initApp();

const dialog = document.getElementById('dialog')
const ajoutPlant = document.getElementById('ajoutPlant')
ajoutPlant.addEventListener('click', function (event){
  dialog.showModal()
  event.preventDefault()
})
const sortireDialog = document.getElementById('sortireDialog')
sortireDialog.addEventListener('click', function(event){
  dialog.close()
  event.preventDefault()
})



const productContainer = document.getElementById('productContainer')
async function displayProduct(datas) {
  
  console.log(datas);
  
  
  productContainer.innerHTML =''
  
  
  datas.forEach((product)=>{
    
    productContainer.innerHTML+=`<article class=" border-2 border-black rounded-[12px] bg-[#16251C] text-[#E8F0E9] border border-[#24382B] hover:border-[#3F5E49]">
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
                    <dd>${product.price} DH</dd>
                  </div>
                </div>
              </dl>
              <br>
              <div class="flex justify-around ">
                <button type="button" class="bg-lime-400/10 text-lime-300 border border-lime-400 rounded-lg px-4 py-2">Modifier</button>
                <button type="button" class="bg-rose-500/10 text-rose-400 border border-rose-500 rounded-lg px-4 py-2">Suprimer</button>
              </div>
              <br>
            </div>
          </article>`
  })
  
  

}
displayProduct(plants)


async function displayDashbord() {
  const productLength = document.getElementById('productLength')
  const productTotale = document.getElementById('productTotale')
  const categorieLength = document.getElementById('categorieLength')
  let prixTotal = 0
  let quantityTotal = 0
  
  plants.forEach((product)=>{
    prixTotal+=Number(product.quantity)*Number(product.price)
    quantityTotal+=Number(product.quantity)
  })
  productLength.textContent=`${quantityTotal} Unit`
  productTotale.textContent=`${prixTotal.toFixed(2)} DH`
  categorieLength.textContent=`${plants.length} de categories`
}



// async function reservationPlant() {
//   const data = await getProduct()
//   const formReservation = document.getElementById('formReservation')
//   const inputs = formReservation.querySelectorAll('input')
//   const sentReservationBtn = document.getElementById('sentReservationBtn')
  
//   sentReservationBtn.addEventListener('click',function(event){
//     event.preventDefault()
//     for(let i = 0 ; i<inputs.length;i++){


//       // let inputTrimed = input.value.trim()
//       if(inputs[i].value.trim()==''){
//         dialog.close();
//         Swal.fire({
//           icon: "error",
//           title: "Oops...",
//           text: "il y a des champs vide dans la reservation",
//           theme: 'dark'
//         })
//         return
//       }else{
//         // creerReservaion(inputs,data)
//         dialog.close();
//         Swal.fire({
          
//           icon: "success",
//           title: "Your work has been saved",
//           showConfirmButton: false,
//           timer: 1500,
//           theme: 'dark'
//         });
//       }

//     }
      
//   })
// }

// reservationPlant() 

async function getInputsData(){
  const formReservation = document.getElementById('formReservation');
  const sentReservationBtn = document.getElementById('sentReservationBtn')
  sentReservationBtn.addEventListener('click', function(event){
    event.preventDefault()
    // const data = plants
    const formData = new FormData(formReservation);
    const obj = Object.fromEntries(formData.entries());
    let idOfObjet = `plt-${Date.now()}`
    obj.id=idOfObjet
    console.log(obj);
    if (obj.name && obj.category && obj.exposition && obj.image && obj.watering && obj.scientificName && obj.quantity && obj.price){
      plants.push(obj);
      console.log(plants);
      
      displayProduct(plants)
      formReservation.reset()
          dialog.close();
          Swal.fire({
            
            icon: "success",
            title: "Your work has been saved",
            showConfirmButton: false,
            timer: 1500,
            theme: 'dark'
          });
      
    }else{
      dialog.close();
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "il y a des champs vide dans la reservation",
          theme: 'dark'
        })
    }
  })
  
}
