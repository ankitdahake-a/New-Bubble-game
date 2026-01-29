var timer = 60;
var score = 0;

var hitrn = 0;




function increaseScore (){
    score += 10;
    document.querySelector("#scorevalue").textContent = score;
} increaseScore()


function makeBubble (){
     
 var cluster = "";
 
 for(var i=1; i<=269; i++){
     var randomNumber = Math.floor(Math.random()*10)
    cluster += ` <div class="bubble">${randomNumber}</div>`
 }

 document.querySelector("#pbtm").innerHTML = cluster;  


 function runTimer(){
     var timerInterval = setInterval(() => {
        if (timer > 0){
         timer--;

        document.querySelector("#timerValue").textContent = timer;
        }
        else{
            clearInterval(timerInterval);
            document.querySelector("#pbtm").innerHTML = `<h1> Game is over <h1 /> `;
        }
       
    }, 1000);
    
 }
 runTimer()

}
makeBubble();

function getNewHit (){
    hitrn = Math.floor(Math.random()*10);
    document.querySelector("#hitval").textContent = hitrn;
}getNewHit()

document.querySelector("#pbtm ").addEventListener("click", function(dets){
    var clickedNumber = Number(dets.target.textContent);
    if(clickedNumber === hitrn){
         increaseScore();
         makeBubble()
         getNewHit()
    }
});