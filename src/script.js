let urlpRroduct = "data/plants.json";
let plants = [];

const plantContainer = document.getElementById("plantContainer");
const ImageInput = document.getElementById("ImageInput");
const nameInput = document.getElementById("nameInput");
const scientificNameInput = document.getElementById("scientificNameInput");
const categorieInput = document.getElementById("categorieInput");
const expositionInput = document.getElementById("expositionInput");
const wateringInput = document.getElementById("wateringInput");
const quantiteInput = document.getElementById("quantiteInput");
const priceInput = document.getElementById("priceInput");


const labelImage = document.getElementById("labelImage");
const labelScientificName = document.getElementById("labelScientificName");
const labelCategorie = document.getElementById("labelCategorie");
const labelExposition = document.getElementById("labelExposition");
const labelWatering = document.getElementById("labelWatering");

const textRegex = /^[a-zA-Z]+$/;
const numberRegex = /^[0-9]+(\.[0-9]+)?$/;
const linkRegex = /^https?:\/\/.+$/;

async function getProduct() {
  try {
    let response = await fetch(urlpRroduct);
    let data = await response.json();

    if (!response.ok) {
      throw new Error("Erreur HTTP");
    }
    plants = data.plants;
    return plants

  } catch (error) {
    console.log("error dans fetchi data", error)
    
  }
}

async function initApp() {
  await getProduct();

  displayProduct(plants);

  displayDashbord();

  filtragePlants();

  ajoutPlants();

  suprimeModifyPlants();
}

initApp();

const dialog = document.getElementById("dialog");
const ajoutPlant = document.getElementById("ajoutPlant");
ajoutPlant.addEventListener("click", function (event) {
  dialog.showModal();
  event.preventDefault();
});
const sortireDialog = document.getElementById("sortireDialog");
sortireDialog.addEventListener("click", function (event) {
  dialog.close();
  event.preventDefault();
});
const closeDialogModifier = document.getElementById("closeDialogModifier");
const dialogModifier = document.getElementById("dialogModifier");
closeDialogModifier.addEventListener("click", function () {
  dialogModifier.showModal();
});

const productContainer = document.getElementById("productContainer");
async function displayProduct(datas) {
  productContainer.innerHTML = "";
  let stockMessage = "";
  
  
  datas.forEach((product) => {
    if (Number(product.quantity) < 5) {
      stockMessage = `
        <p class="text-red-900 font-bold bg-red-300 rounded-full p-2">
          Stock critique !
       </p>`
    }
    else { {
      stockMessage = `
        <p class="text-green-900 font-bold bg-green-300 rounded-full p-2">
          en Stock  !
       </p>`
    }}
    productContainer.innerHTML += `<article class=" border-2  rounded-[12px] bg-[#16251C] text-[#E8F0E9] border border-[#24382B] hover:border-[#3F5E49]">
            <img src="${product.image}" alt="${product.name}" class="w-[100%] h-[230px] rounded-[12px]" />
            <div>
              <div class="flex justify-between">
                <div>
                  <h2 class="text-xl font-bold text-white">${product.name}</h2>
                  <p class="text-sm text-gray-400 italic mt-1">${product.scientificName}</p>
                </div>
                <span class="text-sm bg-green-500/20 text-green-300 px-3 py-1 mt-5 rounded-full">${product.category}</span>
              </div>
  
              <div>
                <div class="flex justify-around">
                  <div>
                    <p >Exposition</p>
                    <p class="text-base font-semibold text-gray-200">${product.exposition}</p>
                  </div>
                  <div>
                    <p>Arrosage</p>
                    <p class="text-base font-semibold text-gray-200">${product.watering}</p>
                  </div>
                </div>
                <br>
                <div class="flex justify-around">
                  <div >
                    <p>Quantité</p>
                    <p class="text-lg font-bold text-white">${product.quantity}</p>
                    ${stockMessage}
                  </div>
                  <div>
                    <p>Prix unitaire</p>
                    <p class="text-lg font-bold text-green-400">${product.price} DH</p>
                  </div>
                </div>
              </div>
              <br>
              <div class="flex justify-around ">
                <button id="modierPlant" type="button" data-id="${product.id}"  class="modierPlant bg-lime-400/10 text-lime-300 border border-lime-400 rounded-lg px-4 py-2">Modifier</button>
                <button id="suprimerPlant" data-id="${product.id}" type="button" class="suprimerPlant bg-rose-500/10 text-rose-400 border border-rose-500 rounded-lg px-4 py-2">Suprimer</button>
              </div>
              <br>
            </div>
          </article>`;
  });
}

async function displayDashbord() {
  const quantityPlants = document.getElementById("quantityPlants");
  const productTotale = document.getElementById("productTotale");
  const categorieLength = document.getElementById("categorieLength");
  let prixTotal = 0;
  let quantityTotal = 0;

  plants.forEach((product) => {
    prixTotal += Number(product.quantity) * Number(product.price);
    quantityTotal += Number(product.quantity);
  });
  quantityPlants.textContent = `${quantityTotal} Unit`;
  productTotale.textContent = `${prixTotal.toFixed(2)} DH`;
  categorieLength.textContent = `${plants.length} de categories`;
}

async function ajoutPlants() {
  const formReservation = document.getElementById("formReservation");
  const sentReservationBtn = document.getElementById("sentReservationBtn");
  sentReservationBtn.addEventListener("click", function (event) {
    event.preventDefault();
    const formData = new FormData(formReservation);
    // console.log(formData);

    const obj = Object.fromEntries(formData.entries());
    console.log(obj);

    let idOfObjet = `plt-${Date.now()}`;
    obj.id = idOfObjet;
    console.log(obj);
    if (
      obj.name &&
      obj.category &&
      obj.exposition &&
      obj.image &&
      obj.watering &&
      obj.scientificName &&
      obj.quantity &&
      obj.price &&
      textRegex.test(obj.name) &&
      numberRegex.test(obj.quantity) &&
      linkRegex.test(obj.image)&&
      numberRegex.test(obj.price)&&
      textRegex.test(obj.watering)&&
      textRegex.test(obj.exposition)&&
      textRegex.test(obj.category)

    ) {
      plants.unshift(obj);
      console.log(plants);

      displayDashbord();
      displayProduct(plants);
      formReservation.reset();
      dialog.close();
      Swal.fire({
        icon: "success",
        title: "Your work has been saved",
        showConfirmButton: false,
        timer: 1500,
        theme: "dark",
      });
    } else {
      dialog.close();
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "il y a des champs vide ou invalid dans l'ajoute d'une plant ",
        theme: "dark",
      });
    }
  });
}



let currentPlantId = null
async function suprimeModifyPlants() {
  const suprimerPlant = document.getElementById("suprimerPlant");
  // const plantContainer = document.getElementById('plantContainer')
  
  productContainer.addEventListener("click", function (event) {
    if (event.target.classList.contains("suprimerPlant")) {
      console.log(event.target.dataset.id);
      currentPlantId = event.target.dataset.id;
      let index = plants.findIndex((d) => d.id == currentPlantId);
      Swal.fire({
        title: "tu veux supprimer cette plante?",
        showDenyButton: true,
        theme: "dark",
        showCancelButton: true,
        confirmButtonText: "ne pas suprimer",
        denyButtonText: `Suprimer la plant`,
      }).then((result) => {
        /* Read more about isConfirmed, isDenied below */
        if (result.isConfirmed) {
          Swal.fire({
            text: "lan plante ne pas suprimer",
            icon: "info",
            theme: "dark",
          });
        } else if (result.isDenied) {
          Swal.fire({
            text: "suprimer avec succe!",
            theme: "dark",
            icon: "success",
          });
          console.log(index);
          plants.splice(index, 1);
          displayProduct(plants);
          displayDashbord();
        }
      });
    }

    const dialogModifier = document.getElementById("dialogModifier");
    if (event.target.classList.contains("modierPlant")) {
      dialogModifier.showModal();
      closeDialogModifier.addEventListener("click", function () {
        dialogModifier.close();
        let inputs = formModify.querySelectorAll("input");
        inputs.forEach((input) => (input.value = ""));
        dialogModifier.close();
      });
      console.log(event.target.dataset.id);
      currentPlantId = event.target.dataset.id;

      const plantModier = plants.find((plant) => plant.id == currentPlantId);
      console.log(plantModier);

      nameModified.value = plantModier.name;
      quantityModify.value = Number(plantModier.quantity);
      priceModdify.value = Number(plantModier.price);

      
      btnModifySubmit.addEventListener("click", function (e) {
        e.preventDefault();
        let modifyIndex = plants.findIndex((plant) => plant.id == currentPlantId);
        
        if (modifyIndex === -1){
          return
        } 

        plants[modifyIndex].name = nameModified.value;
        plants[modifyIndex].quantity = quantityModify.value;
        plants[modifyIndex].price = priceModdify.value;
        console.log(
          nameModified.value,
          quantityModify.value,
          priceModdify.value,
        );

        displayProduct(plants);
        displayDashbord();

        let inputs = formModify.querySelectorAll("input");
        inputs.forEach((input) => (input.value = ""));
        dialogModifier.close();
        currentPlantId = null
      });
    }
  });
}

function categoriesPlants() {
  let plantsCategories = [];
  for (let i = 0; i < plants.length; i++) {
    if (!plantsCategories.includes(plants[i].category)) {
      plantsCategories.push(plants[i].category);
    }
  }
  return plantsCategories;
}

async function filtragePlants() {
  let categories = categoriesPlants();
  categories.forEach((categorie) => {
    categorieOptions.innerHTML += `<option id="OptionSelected" value="${categorie}">${categorie}</option>`;
  });

  categorieOptions.addEventListener("change", function (event) {
    console.log(event.target.value);
    let optionSelect = event.target.value;
    let plantsFiltredCategorie = [];
    plants.forEach((plant) => {
      if (plant.category == optionSelect) {
        plantsFiltredCategorie.push(plant);
      }
    });
    displayProduct(plantsFiltredCategorie);
    if (event.target.value == "toutCategories") {
      displayProduct(plants);
    }
  });

  serchInput.addEventListener("input", function () {
    let inputFilter = serchInput.value.toLowerCase();
    console.log(inputFilter);

    let serchResult = [];
    plants.forEach((plant) => {
      if (plant.name.toLowerCase().includes(inputFilter))
        serchResult.push(plant);
    });
    displayProduct(serchResult);
  });

  sortPlants.addEventListener("change", function (event) {
     
    
    if (event.target.value === "defaut"){
      console.log(event.target.value);
      displayProduct(plants)
      console.log(plants);
      
    }
    sortByAtoZ(event);
    
    sortByZtoA(event);

    sortByCroissant(event);

    sortByDecroissant(event);
  });
}
function sortDefault(event){
  
}

function sortByAtoZ(event) {
  if (event.target.value == "Nom A-Z") {
    let result = [...plants]
    let sort;
    for (let i = 0; i < result.length; i++) {
      for (let j = 0; j < result.length; j++) {
        if (result[i].name < result[j].name) {
          sort = result[i];
          result[i] = result[j];
          result[j] = sort;
        }
      }
    }
    displayProduct(result);
  }
}

function sortByZtoA(event) {
  if (event.target.value == "Nom Z-A") {
    let sort;
    let result = [...plants];
    for (let i = 0; i < result.length; i++) {
      for (let j = 0; j < result.length; j++) {
        if (result[i].name > result[j].name) {
          sort = result[i];
          result[i] = result[j];
          result[j] = sort;
        }
      }
    }
    displayProduct(result);
  }
}
function sortByCroissant(event) {
  if (event.target.value == "Prix croissant") {
    let sort;
    let result = [...plants];
    for (let i = 0; i < result.length; i++) {
      for (let j = 0; j < result.length; j++) {
        if (result[i].price < result[j].price) {
          sort = result[i];
          result[i] = result[j];
          result[j] = sort;
        }
      }
    }
    displayProduct(result);
  }
}
function sortByDecroissant(event) {
  if (event.target.value == "Prix décroissant") {
    let sort;
    let result = [...plants];
    for (let i = 0; i < result.length; i++) {
      for (let j = 0; j < result.length; j++) {
        if (result[i].price > result[j].price) {
          sort = result[i];
          result[i] = result[j];
          result[j] = sort;
        }
      }
    }
    displayProduct(result);
  }
}
