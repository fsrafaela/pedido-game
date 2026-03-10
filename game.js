const canvas = document.getElementById("game")
const ctx = canvas.getContext("2d")

// IMAGENS
let playerImg = new Image()
const infectedImg = new Image()
const heartImg = new Image()

infectedImg.src = "assets/infected.png"
heartImg.src = "assets/heart.png"

let player = {
x:100,
y:200,
size:50,
speed:5
}

let hearts=[]
let infected=[]

let progress=0

const keys={}

document.addEventListener("keydown",e=>keys[e.key]=true)
document.addEventListener("keyup",e=>keys[e.key]=false)

function chooseCharacter(type){

playerImg.src="assets/"+type+".png"

document.getElementById("characters").classList.add("hidden")
document.getElementById("gameArea").classList.remove("hidden")

startGame()

}

// SPAWN

function spawnHeart(){

hearts.push({
x:Math.random()*850,
y:Math.random()*450,
size:30
})

}

function spawnInfected(){

infected.push({
x:Math.random()*900,
y:Math.random()*500,
size:50,
speed:0.35
})

}

setInterval(spawnHeart,3000)
setInterval(spawnInfected,6000)

// MOVIMENTO PLAYER

function movePlayer(){

if(keys["ArrowUp"]) player.y -= player.speed
if(keys["ArrowDown"]) player.y += player.speed
if(keys["ArrowLeft"]) player.x -= player.speed
if(keys["ArrowRight"]) player.x += player.speed

// LIMITES DO MAPA

if(player.x < 0) player.x = 0
if(player.y < 0) player.y = 0

if(player.x + player.size > canvas.width)
player.x = canvas.width - player.size

if(player.y + player.size > canvas.height)
player.y = canvas.height - player.size

}

// COLISÃO

function collision(a,b){

return a.x < b.x + b.size &&
a.x + a.size > b.x &&
a.y < b.y + b.size &&
a.y + a.size > b.y

}

// UPDATE

function update(){

movePlayer()

// INFECTADOS PERSEGUINDO

infected.forEach(i=>{

if(i.x < player.x) i.x += i.speed
if(i.x > player.x) i.x -= i.speed
if(i.y < player.y) i.y += i.speed
if(i.y > player.y) i.y -= i.speed

})

// PEGAR CORAÇÃO

hearts.forEach((h,index)=>{

if(collision(player,h)){

hearts.splice(index,1)

progress+=10
updateBar()

}

})

// INFECTADO ENCOSTOU

infected.forEach(i=>{

if(collision(player,i)){

progress-=10
updateBar()

}

})

if(progress>=100){
endGame()
}

}

// BARRA

function updateBar(){

if(progress < 0) progress = 0

document.getElementById("progress").style.width = progress + "%"

}

// DESENHO

function draw(){

// FUNDO ESCURO
ctx.fillStyle = "#0b0f0c"
ctx.fillRect(0,0,canvas.width,canvas.height)

// PLAYER
ctx.drawImage(playerImg,player.x,player.y,player.size,player.size)

// CORAÇÕES
hearts.forEach(h=>{
ctx.drawImage(heartImg,h.x,h.y,h.size,h.size)
})

// INFECTADOS
infected.forEach(i=>{
ctx.drawImage(infectedImg,i.x,i.y,i.size,i.size)
})

}

// LOOP

function gameLoop(){

update()
draw()

requestAnimationFrame(gameLoop)

}

function startGame(){

gameLoop()

}

// FINAL

function endGame(){

document.getElementById("gameArea").classList.add("hidden")
document.getElementById("final").classList.remove("hidden")

}

// BOTÕES

document.querySelector(".yes").onclick=function(){

document.getElementById("final").innerHTML=`

<h1>Ela disse SIM ❤️</h1>

<img src="${playerImg.src}" width="200">

<p>Agora sobrevivemos juntos.</p>

`

}

document.querySelector(".no").onclick=function(){

document.getElementById("final").innerHTML=`

<h1>Você foi infectado...</h1>

<img src="assets/infected.png" width="200">

<p>Game Over.</p>

`

}