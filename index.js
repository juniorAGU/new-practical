let container = document.querySelector(".container");
let prodot = [];

 (async()=>{
    fetch("index.json")
  .then(response => response.json())
  .then(data =>{
    prodot = data.cloth
    addAgain()
    })
 })();

const addAgain = () => {
    container.innerHTML = "";
    if(prodot.length > 0){
        prodot.map(element => {
            let newElement = document.createElement("div");
            newElement.classList.add("item");
            newElement.dataset.id = element.id
            newElement.innerHTML = `
            <div class="img">
                <img src="${element.image}">
            </div>
            <div class="h1">
                <h1>${element.Name}</h1>
            </div>
            <div class="price">
                <p>$${element.price}</p>
            </div>
            <div class="button">
                <button class="add-to-cart">add to cart</button>
            </div>
            `;
            container.appendChild(newElement);
        });

    }
}
let icon1 = document.querySelector(".icon1")
let carts = []

 container.addEventListener("click", (event) => {
    let positionClick = event.target;
    if(positionClick.classList.contains("add-to-cart")){
        let pushItems = positionClick.parentElement.parentElement.dataset.id;
       addtoCart(pushItems)
        //let produt_id = positionClick.parentElement.parentElement.dataset.id;
        
    }
 })
 const addtoCart =  (pushItems) =>{
    let positionIndex = carts.findIndex((value) => value.id  == pushItems);
    if(carts.length <= 0){
        carts = [{
            id: pushItems,
            quantity: 1
        }]
    }else if(positionIndex < 0){
        carts.push({
            id: pushItems,
            quantity: 1
        })
    }else{
        carts[positionIndex].quantity = carts[positionIndex].quantity + 1
    }
    addtoHtml();
 }

let cartPlace = document.querySelector(".carts")
 const addtoHtml = () => {
     cartPlace.innerHTML = "";
     let total = 0;
    if(carts.length > 0){
        carts.map(cart => {
            total = total + cart.quantity
            let element = document.createElement("div")
            element.classList.add("main")
            let position = prodot.findIndex((value) => value.id == cart.id);
            let info = prodot[position]
            if(!info) return;
            element.innerHTML = `
            <div class="img">
                    <img src="${info.image}" alt="image">
                  </div>
                  <div class="h1">
                    <h1>${info.Name}</h1>
                  </div>
                  <div class="price">
                    <p>$${info.price * cart.quantity}</p>
                  </div>
                  <div class="button">
                    <button class="remove">X</button>
                    <span>${cart.quantity}</span>
                  <button class="add"> + </button>
                  </div>
            `
            cartPlace.appendChild(element)
        })
    }
    icon1.textContent = total
 }


 let cartList = document.querySelector(".cart-section")
 let body = document.querySelector("body")
  let button = document.querySelector(".close-tab")
 button.addEventListener("click", () => {
    cartList.style.transform = "translateX(470px)"
 })
 
 body.addEventListener("click",(event) => {
    let spaceClick = event.target
    if(spaceClick.classList.contains("icon1")){
        cartList.style.transform = "translateX(0px)" 
    }
    // cartList.classList.add("icon-return")
 })