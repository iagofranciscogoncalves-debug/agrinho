const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20;

let cobra = [
    {x:9*box,y:10*box}
];

let direcao="RIGHT";

let comida = novaComida();

let lixo = novoLixo();

let pontos=0;

document.addEventListener("keydown",mover);

function mover(e){

if(e.key=="ArrowLeft" && direcao!="RIGHT")
direcao="LEFT";

if(e.key=="ArrowUp" && direcao!="DOWN")
direcao="UP";

if(e.key=="ArrowRight" && direcao!="LEFT")
direcao="RIGHT";

if(e.key=="ArrowDown" && direcao!="UP")
direcao="DOWN";

}

function novaComida(){

return{
x:Math.floor(Math.random()*20)*box,
y:Math.floor(Math.random()*20)*box
};

}

function novoLixo(){

return{
x:Math.floor(Math.random()*20)*box,
y:Math.floor(Math.random()*20)*box
};

}

function desenhar(){

ctx.fillStyle="#d9f99d";
ctx.fillRect(0,0,400,400);

ctx.font="20px Arial";

ctx.fillText("🌽",comida.x,comida.y+18);

ctx.fillText("🗑️",lixo.x,lixo.y+18);

for(let i=0;i<cobra.length;i++){

ctx.fillStyle=i==0?"darkgreen":"green";

ctx.fillRect(cobra[i].x,cobra[i].y,box,box);

ctx.strokeStyle="white";
ctx.strokeRect(cobra[i].x,cobra[i].y,box,box);

}

let x=cobra[0].x;
let y=cobra[0].y;

if(direcao=="LEFT") x-=box;
if(direcao=="RIGHT") x+=box;
if(direcao=="UP") y-=box;
if(direcao=="DOWN") y+=box;

if(
x<0||
x>=400||
y<0||
y>=400||
colisao(x,y,cobra)
){
fim();
return;
}

if(x==lixo.x && y==lixo.y){

alert("Você bateu no lixo! Preserve o meio ambiente.");

fim();

return;

}

let novaCabeca={x,y};

if(x==comida.x && y==comida.y){

pontos++;

document.getElementById("score").innerHTML=pontos;

comida=novaComida();

lixo=novoLixo();

}else{

cobra.pop();

}

cobra.unshift(novaCabeca);

}

function colisao(x,y,array){

for(let i=0;i<array.length;i++){

if(x==array[i].x && y==array[i].y){

return true;

}

}

return false;

}

function fim(){

clearInterval(jogo);

alert("Fim de jogo!\nPontuação: "+pontos);

}

function reiniciar(){

location.reload();

}

let jogo=setInterval(desenhar,150);