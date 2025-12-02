//add image as a background
document.body.style.backgroundImage="url(images/land.jpg)";
document.body.style.backgroundRepeat="no-repeat";
document.body.style.backgroundSize="cover";
document.body.style.cursor = "url('images/mouse.png') 25 25, auto";
let StartButtom=document.createElement("button");
StartButtom.innerText="Start";
document.body.append(StartButtom);


let StopButtom=document.createElement("button");
StopButtom.innerText="Stop";
document.body.append(StopButtom);


let scoreDiv = document.createElement("div");
let count=0;
scoreDiv.innerText = `Score:${count}`;
scoreDiv.style.width="200px";
scoreDiv.style.width="200px";
scoreDiv.style.position = "absolute";
scoreDiv.style.top = "10px";
scoreDiv.style.left = "800px";
scoreDiv.style.fontSize = "30px";
scoreDiv.style.fontWeight = "bold";
document.body.append(scoreDiv);


let timer=60;
let timerDiv = document.createElement("div");
timerDiv.innerText = `timer: ${timer}`;
timerDiv.style.position = "absolute";
timerDiv.style.top = "10px";
timerDiv.style.right = "10px";
timerDiv.style.fontSize = "30px";
timerDiv.style.fontWeight = "bold";
timerDiv.style.color = "red";
document.body.append(timerDiv);

let allBirds=[];
class bird
{
    constructor()
    {
this.imgBird=document.createElement("img");
this.imgBird.src="images/bird.gif";
this.imgBird.style.position="absolute";
this.imgBird.style.width="200px";
this.imgBird.style.height="200px";
document.body.append(this.imgBird);
this.topImg= Math.floor(Math.random() * (window.innerHeight - 200));
this.imgBird.style.bottom=this.topImg+"px";
this.bottomImg=this.topImg;
this.left=0;
this.id;
this.id2;
    }

fly()
{
setTimeout(()=>
    {
this.id=setInterval(()=>
{
this.left+=20;
if(this.left<window.innerWidth-180)
    {
this.imgBird.style.left=this.left+"px";
    }
    else
        {
          this.imgBird.style.visibility="hidden";
        }
},40)
    },100)
}


fall()
{
   this.bottomImg-=20;
   this.imgBird.src="images/bird2.png";
    if(this.bottomImg>0)
        {
        this.imgBird.style.bottom=this.bottomImg+"px";
        }
    else if(this.bottomImg<=0)
        {
            clearInterval(this.id);
            clearInterval(this.id2);
            this.imgBird.style.visibility="hidden";
        }
}

kill()
{
    clearInterval(this.id);

this.id2=setInterval(()=>
        {
     this.fall();
        },30)
}
}


let start;
let id3;   
let id4;
StartButtom.onclick = function() {
    
 clearInterval(id4);  
    clearInterval(start); 
    clearInterval(id3);
    id4 = setInterval(() => {
        if (timer > 0) {
            timer--;
            timerDiv.innerText = `time: ${timer}`;
        } else {
            clearInterval(id4);
            clearInterval(id3);
            clearInterval(start);
            if(count>=100)
                {
                    alert(`you win your score is ${count}`);
                }
                else
                    {
                        alert(`Game Over you score only ${count}`);
                    }
        }
    }, 1000);

    
    function startLevel2() {
        id3 = setInterval(() => {
            let bird2 = new bird();
            allBirds.push(bird2);
            bird2.fly();
            bird2.imgBird.onclick = function() {
                bird2.kill();
                count += 1;
                scoreDiv.innerText = `Score:${count}`;
            }
        }, 300); 
    }

    
    start = setInterval(() => {
        let bird1 = new bird();
        allBirds.push(bird1);
        bird1.fly();
        
        bird1.imgBird.onclick = function() {
            bird1.kill();
            count += 1;
            scoreDiv.innerText = `Score:${count}`;

          
            if (count == 10) {
                clearInterval(start); 
                startLevel2();       
            }
        }
    }, 2000); 
}

// let id3=null;
// speedButton.onclick=function()
// {
//     if(id3!=null)
//         {
//             clearInterval(id3);
//         }
 
// }




StopButtom.onclick=function()
{
    clearInterval(id4);
    clearInterval(id3);
    clearInterval(start);
}