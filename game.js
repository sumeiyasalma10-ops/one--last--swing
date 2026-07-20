const title = document.getElementById("title");
const comic = document.getElementById("comic");
const music = document.getElementById("music");

const ending = document.getElementById("ending");

const yes = document.getElementById("yes");
const no = document.getElementById("no");

const story = [

{
text:"Hey Mwai 👋",
top:"18%",
left:"10%",
typing:1500,
pause:2500
},

{
text:"I hope you're doing okay. 🙂",
top:"42%",
left:"52%",
typing:1500,
pause:2500
},

{
text:"I've been thinking a lot about everything... 💭",
top:"68%",
left:"10%",
typing:1500,
pause:2800
},

{
text:"I know I have a habit of making things about me. 😔",
top:"20%",
left:"66%",
typing:1500,
pause:3200
},

{
text:"I never realized how much it affected you until you told me. 💔",
top:"70%",
left:"50%",
typing:1500,
pause:3500
},

{
text:"Looking back, I understand why you were hurt. 😞",
top:"22%",
left:"12%",
typing:1500,
pause:3000
},

{
text:"You deserved someone who listened better. 🫶",
top:"60%",
left:"60%",
typing:1500,
pause:3000
},

{
text:"I'm genuinely sorry for hurting you. ❤️",
top:"18%",
left:"55%",
typing:1500,
pause:3000
},

{
text:"...and for being such a jerk. 😔",
top:"70%",
left:"20%",
typing:1500,
pause:3200
},

{
text:"I wish I had understood sooner. 🌙",
top:"25%",
left:"68%",
typing:1500,
pause:3000
},

{
text:"I don't expect everything to magically be okay. 🤍",
top:"65%",
left:"10%",
typing:1500,
pause:3500
},

{
text:"I just wanted you to know... 🥹",
top:"18%",
left:"45%",
typing:1500,
pause:2500
},

{
text:"You meant a lot to me. ❤️",
top:"70%",
left:"55%",
typing:1500,
pause:3000
},

{
text:"Thank you for every laugh. 😊",
top:"20%",
left:"15%",
typing:1500,
pause:3000
},

{
text:"For every late-night conversation. 🌙",
top:"60%",
left:"62%",
typing:1500,
pause:3000
},

{
text:"And for every memory we made together.",
top:"35%",
left:"25%",
typing:1500,
pause:3200
},

{
text:"I truly hope life gives you everything you've been working so hard for. 🌟",
top:"68%",
left:"10%",
typing:1500,
pause:3500
},

{
text:"I'll always be rooting for you, even from a far. 🤍",
top:"20%",
left:"60%",
typing:1500,
pause:3200
},

{
text:"Take care of yourself, okay? 🫶",
top:"60%",
left:"20%",
typing:1500,
pause:3500
}

];

document.body.addEventListener("click", startMovie, { once:true });

function startMovie(){

    title.style.opacity = "0";

music.volume = 0.35;

music.currentTime = 0;

music.play().catch(function(error){

    console.log(error);

});

    setTimeout(()=>{

        title.style.display="none";

    },1500);

    showBubble(0);

}function showBubble(index){

    if(index >= story.length){

        setTimeout(showEnding,2000);

        return;

    }

    const msg = story[index];

    const bubble = document.createElement("div");

    bubble.className = "bubble";

    bubble.style.top = msg.top;
    bubble.style.left = msg.left;
    bubble.style.maxWidth = "80vw";

    bubble.innerHTML = `
        <div class="typing">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;

    comic.appendChild(bubble);

    requestAnimationFrame(function(){

        bubble.classList.add("show");

    });

    setTimeout(function(){

        bubble.textContent = msg.text;

        setTimeout(function(){

            bubble.classList.add("hide");

            setTimeout(function(){

                bubble.remove();

                showBubble(index + 1);

            },800);

        },msg.pause);

    },msg.typing);

}function showEnding(){

    ending.style.display = "flex";


}

let noClicks = 0;

yes.addEventListener("click",function(){

    document.getElementById("question").textContent = "Thank you. ❤️";

    document.getElementById("board").style.display = "none";

});

no.addEventListener("click",function(){

    noClicks++;

    if(noClicks === 1){

        document.getElementById("question").textContent = "Please... 🥺";

    }

    else{

        document.getElementById("question").textContent = "I understand. 💙";

        document.getElementById("board").style.display = "none";

    }

});
