let spanPizza = document.getElementById('pizza')
let imagePizza = document.getElementById('imagePizza')
let btnSave = document.getElementById('btnSave')
let btnReset = document.getElementById('btnReset')
let ulBoutique = document.getElementById('boutique')
let divPizzeria = document.getElementById('pizzeria')

let pizzaCount = 0

let pizzeria = []

//récupère la valeur sauvgarder
pizzaCount = localStorage.getItem('pizzaCount')
pizzaCount = Number(pizzaCount)



//affiche la valeur sur le html
spanPizza.innerText = pizzaCount

function makePizzayolo(){
    //ajout en HTML
    let new_img = document.createElement('img')
    new_img.src = "./pizzayolo.webp"
    new_img.height = "100"
    divPizzeria.appendChild(new_img)
    //ajout en JavaScript
    pizzeria.push(setInterval(()=>{
        makePizza()
    },1000))
}

function addPizzayolo(){
    let new_li = document.createElement('li')
    let new_btn = document.createElement('button')
    new_btn.innerText = "1 pizzaylo pour 100 pizza"
    new_li.appendChild(new_btn)
    ulBoutique.appendChild(new_li)
    new_btn.addEventListener('click',()=>{
        if (pizzaCount >= 10) {
            //retirer des pizza et changer l'affichage 
            pizzaCount = pizzaCount - 10
            spanPizza.innerText = pizzaCount
            makePizzayolo()
        }
    })
}

function makePizza(){
    pizzaCount = pizzaCount + 1
    spanPizza.innerText = pizzaCount
    if (pizzaCount == 10 && localStorage.getItem('pizzayolo') != "true" ) {
        //ajout d'un bouton pizzayolo
        addPizzayolo()
        localStorage.setItem('pizzayolo', "true")
    }
}

//récupère le nombre de pizzayolo et les ajoute dans la pizzeria
let size = localStorage.getItem('pizzayoloCount')
size = Number(size)

for (let index = 0; index < size; index++) {
    makePizzayolo()
}




// let inter = setInterval(()=>{},1000)




if (localStorage.getItem('pizzayolo') == "true") {
    addPizzayolo()    
}


imagePizza.addEventListener("click", ()=>{
    //augmenter le nombre de pizza de 1
    makePizza()
})

btnSave.addEventListener('click',()=>{
    //sauvgarder le nombre de pizza
    localStorage.setItem('pizzaCount', pizzaCount)
    //sauvgarder le nombre de pizzayolo
    localStorage.setItem('pizzayoloCount', pizzeria.length)
})

window.onclose(()=>{
    //sauvgarder le nombre de pizza
    localStorage.setItem('pizzaCount', pizzaCount)
    //sauvgarder le nombre de pizzayolo
    localStorage.setItem('pizzayoloCount', pizzeria.length)
})

btnReset.addEventListener('click', ()=>{
    //réinitialise les valeurs en cache
    localStorage.setItem('pizzaCount', 0)
    localStorage.setItem('pizzayolo', 0)
    localStorage.setItem('pizzayoloCount', 0)
    pizzaCount = 0
    spanPizza.innerText = pizzaCount
    ulBoutique.innerHTML = ""
    divPizzeria.innerHTML = ""
    for (let index = 0; index < pizzeria.length; index++) {
        clearInterval(pizzeria[index])
        
    }
    pizzeria.splice(0)
})
