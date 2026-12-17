const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');

const { ipcRenderer } = require('electron');
const lottieND = require('lottie-web');
const { write } = require('original-fs');
let body = document.getElementById('body');

body.classList.add('nocursor');
const audioCtx = new AudioContext();
const audiobuz1 = new Audio("./assets/sounds/buzz1.wav");
const sourcebuz1 = audioCtx.createMediaElementSource(audiobuz1);
sourcebuz1.connect(audioCtx.destination);

const audiobuz2 = new Audio("./assets/sounds/buzz2.wav");
const sourcebuz2 = audioCtx.createMediaElementSource(audiobuz2);
sourcebuz2.connect(audioCtx.destination);

const audio_onetwothree = new Audio("./assets/sounds/onetwothree1.wav");
const sourceonetwothree = audioCtx.createMediaElementSource(audio_onetwothree);
sourceonetwothree.connect(audioCtx.destination);

const audio_roundend = new Audio("./assets/sounds/roundend.wav");
const sourceroundend = audioCtx.createMediaElementSource(audio_roundend);
sourceroundend.connect(audioCtx.destination);

const audio_gameover = new Audio("./assets/sounds/gameover2.wav");
const sourcegameover = audioCtx.createMediaElementSource(audio_gameover);
sourcegameover.connect(audioCtx.destination);



const port = new SerialPort({
    path: 'COM3', //EDIT AS NEEDED
    baudRate: 115200, //EDIT AS NEEDED
    dataBits: 8,
    parity: 'none',
    stopBits: 1,
    flowControl: false
}, function () { })

port.on('error', function (err) { console.log('Error: ', err.message); })

const parser = port.pipe(new ReadlineParser({ delimiter: '\r\n' }));

var gameMode = "twoplayers";
var difficulty = "Medium"; // Default difficulty
var ageLevel = "Adult"; // Default age level

var gamePlayers = [
    {
        pseudo: "player1",
        scores: [0, 0, 0, 0, 0],
        sumscore: 0
    },
    {
        pseudo: "player2",
        scores: [0, 0, 0, 0, 0],
        sumscore: 0
    },
]


let gameStart = false;
let configLoad = false;
let pointJ1 = 0;
let pointJ2 = 0;
let numRound = 1;
parser.on('data', (data) => {
    console.log(data);
    if (data == "AD" && !gameStart) {
        document.querySelectorAll('.modechoice .choices > .choice')[0].classList.add('modechoiceselected');
        document.querySelectorAll('.modechoice .choices > .choice')[1].classList.remove('modechoiceselected');
        ageLevel = "Adult";

    } else if (data == "YO" && !gameStart) {
        document.querySelectorAll('.modechoice .choices > .choice')[1].classList.add('modechoiceselected');
        document.querySelectorAll('.modechoice .choices > .choice')[0].classList.remove('modechoiceselected');
        document.querySelectorAll('.modechoice .choices > .choice')[2].classList.remove('modechoiceselected');
        ageLevel = "Young";

    } else if (data == "CH" && !gameStart) {
        document.querySelectorAll('.modechoice .choices > .choice')[2].classList.add('modechoiceselected');
        document.querySelectorAll('.modechoice .choices > .choice')[0].classList.remove('modechoiceselected');
        document.querySelectorAll('.modechoice .choices > .choice')[1].classList.remove('modechoiceselected');
        ageLevel = "Child";
    }

    if (data == "HD") {
        document.querySelectorAll('.difficultychoice .choices > .choice')[0].classList.add('difficultychoiceselected');
        document.querySelectorAll('.difficultychoice .choices > .choice')[1].classList.remove('difficultychoiceselected');
        difficulty = "Hard";
        document.querySelector('.difficulty').textContent = difficulty;
    } else if (data == "MD") {
        document.querySelectorAll('.difficultychoice .choices > .choice')[1].classList.add('difficultychoiceselected');
        document.querySelectorAll('.difficultychoice .choices > .choice')[0].classList.remove('difficultychoiceselected');
        document.querySelectorAll('.difficultychoice .choices > .choice')[2].classList.remove('difficultychoiceselected');
        difficulty = "Medium";
        document.querySelector('.difficulty').textContent = difficulty;

    } else if (data == "ES") {
        document.querySelectorAll('.difficultychoice .choices > .choice')[2].classList.add('difficultychoiceselected');
        document.querySelectorAll('.difficultychoice .choices > .choice')[0].classList.remove('difficultychoiceselected');
        document.querySelectorAll('.difficultychoice .choices > .choice')[1].classList.remove('difficultychoiceselected');
        difficulty = "Easy";
        document.querySelector('.difficulty').textContent = difficulty;
    }


    if (data == "GS" && !gameStart) {
        //console.log(data);
        audio_onetwothree.play();
        document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.add('linecurrentround');
        if (gameMode == "twoplayers") {
            document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.add('linecurrentround');
        }else{
            document.querySelector('.ptop5').style.visibility = 'visible';
            document.querySelector('.total').style.visibility = 'visible';
            document.querySelector('.top5').style.visibility = 'visible';
            if (difficulty == "Easy") {
                 TOPFIVE = JSON.parse(localStorage.getItem("topfivewallES") || "[]");
               
            } else if (difficulty == "Medium") {
                 TOPFIVE = JSON.parse(localStorage.getItem("topfivewallMD") || "[]");
            
            } else if (difficulty == "Hard") {
                 TOPFIVE = JSON.parse(localStorage.getItem("topfivewall") || "[]");
            }
            
            if (TOPFIVE && TOPFIVE.length > 0) {
                SORTEDTOPFIVE = TOPFIVE.sort((a, b) => b.score - a.score);
                console.log("Sorted Top Five: ", SORTEDTOPFIVE);
                
                SORTEDTOPFIVE.forEach((player, index) => {
                    document.querySelectorAll('.playertwo-score > .carro')[index].textContent = padNumberThree(player.score, 3);
                    //document.querySelectorAll('.playertwo-score > .carro')[index].classList.add('topfive');
                    document.querySelectorAll('.toppseudo')[index].textContent = player.pseudo.toUpperCase();
                });
                
            }
        }
        document.querySelector('.splash').style.visibility = 'hidden';
        document.querySelector('.difficulties').style.visibility = 'visible';
        document.querySelector('.difficulty').textContent = difficulty;
        document.querySelector('.resultsarea').style.visibility = 'visible';
        console.log("gameMode",gameMode);
        
        setTimeout(() => {
            gameStart = true;
            timer.start();
            return;
        }, 4000);
        return;
    }

    if (data == "sc1") {
        audiobuz1.play();
        gamePlayers[0].scores[numRound - 1] += 1;
       
        document.querySelectorAll('.playerone-score > .carro')[numRound - 1].textContent = padNumberThree(gamePlayers[0].scores[numRound - 1], 3);
        document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.add('pulse-number');
        if(gameMode == "oneplayer"){
            gamePlayers[0].sumscore = gamePlayers[0].scores.reduce((a, b) => a + b, 0);
            document.querySelector('.score').textContent = padNumberThree(gamePlayers[0].sumscore, 3);
        }
        updateliveuiscore();
        setTimeout(() => {
            document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.remove('pulse-number');
        }, 1500);
    }
    if (data == "sc2") {
        audiobuz2.play();
        gamePlayers[1].scores[numRound - 1] += 1;
        document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].textContent = padNumberThree(gamePlayers[1].scores[numRound - 1], 3);
        document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.add('pulse-number');
        updateliveuiscore();

        setTimeout(() => {
            document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.remove('pulse-number');
        }, 1500);
    }

    if (data == "tmo") {
        document.querySelector('.reactivity').style.visibility = 'visible';
        document.querySelector('.reactivity').textContent = 'TIME OUT!';
        speech.text = "Time out !!";
        window.speechSynthesis.speak(speech);
        setTimeout(() => {
            document.querySelector('.reactivity').style.visibility = 'hidden';
        }, 2000);
    }

    if (data == "smt") {
        document.querySelector('.reactivity').style.visibility = 'visible';
        document.querySelector('.reactivity').textContent = 'TIE!';
        speech.text = "Tie !!";
        window.speechSynthesis.speak(speech);
        setTimeout(() => {
            document.querySelector('.reactivity').style.visibility = 'hidden';
        }, 2000);
    }

})

function updateliveuiscore() {
    if (gamePlayers[0].scores[numRound - 1] > gamePlayers[1].scores[numRound - 1]) {

        document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.remove('redloose');
        document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.remove('greenwin');
        document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.add('greenwin');
        document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.add('redloose');
    } else if (gamePlayers[0].scores[numRound - 1] < gamePlayers[1].scores[numRound - 1]) {

        document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.remove('greenwin');
        document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.remove('redloose');
        document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.add('redloose');
        document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.add('greenwin');
    } else if (gamePlayers[0].scores[numRound - 1] == gamePlayers[1].scores[numRound - 1]) {

        document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.remove('greenwin');
        document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.remove('greenwin');
        document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.add('redloose');
        document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.add('redloose');
    }
}

/*
function showCutPseudo(psd){
 if (psd.length > 6) {
    return psd.substring(0,6);
 }else{
    return psd;
 }
}*/

document.addEventListener('DOMContentLoaded', async function () {

    const storedGameDatas = localStorage.getItem('gameDatas');

    if (storedGameDatas) {
        const gamedatas = JSON.parse(storedGameDatas)
        gamePlayers[0].pseudo = gamedatas.pseudo1;
        gamePlayers[1].pseudo = gamedatas.pseudo2;
        document.querySelector('.pone').style.visibility = 'visible';
        document.querySelector('.ptwo').style.visibility = 'visible';
        document.querySelectorAll('.modechoice .choices > .choice')[0].classList.add('modechoiceselected');
        document.querySelectorAll('.difficultychoice .choices > .choice')[1].classList.add('difficultychoiceselected');
      localStorage.removeItem('gameDatas');
        configLoad = true;
  
        setTimeout(() => {
        if (gamedatas.pseudo2.trim() == "") {
            gameMode = "oneplayer";
            document.querySelector('.ptwo').style.visibility = 'hidden';
            port.write('N'); // Send 'N' to microcontroller to indicate one player mode
        }else{
            gameMode == "twoplayers"
        }
        setTimeout(() => {
            // Send 'o' to microcontroller to indicate configuration is loaded
            port.write('o');
            console.log("send port.write('o')");
            document.querySelector('.pone').textContent = (gamePlayers[0].pseudo).toUpperCase();

            if (gameMode == "twoplayers") {
                document.querySelector('.ptwo').textContent = (gamePlayers[1].pseudo).toUpperCase();
            } else {

                for (let i = 0; i < 5; i++) {
                    document.querySelectorAll('.playertwo-score > .carro')[i].classList.add('topfive');
                }

            }

        }, 1000);
        },2000);

    } else {
        console.log('waiting.... for new');
        await sendData({
            gamestate: "start",
            gamename: "arcade wallcrazylight",
            piste: 1
         },"192.168.1.157");
    }

});

var amongTopfive = false;
var NEWSORTEDTOPFIVE = [];

function setTopFive(scorePlayer1) {
    if (gameMode == 'oneplayer') {

        for (let i = 0; i < 5; i++) {

            if (scorePlayer1 > SORTEDTOPFIVE[i].score) {

                const newtop = {
                    pseudo: gamePlayers[0].pseudo,
                    score: scorePlayer1
                }

                if (!amongTopfive) {
                    SORTEDTOPFIVE.pop();
                    SORTEDTOPFIVE.push(newtop);
                    amongTopfive = true;
                    NEWSORTEDTOPFIVE = SORTEDTOPFIVE.sort((a, b) => b.score - a.score);

                }

                NEWSORTEDTOPFIVE.forEach((player, index) => {
                    document.querySelectorAll('.playertwo-score > .carro')[index].textContent = padNumberThree(player.score, 3);
                    //document.querySelectorAll('.playertwo-score > .carro')[index].classList.add('topfive');
                    document.querySelectorAll('.toppseudo')[index].textContent = player.pseudo.toUpperCase();
                });

                document.querySelectorAll('.toppseudo')[i].classList.add('best');
                document.querySelectorAll('.playertwo-score > .carro')[i].classList.add('best');
               
                if (difficulty == "Easy") {
                    localStorage.setItem("topfivewallES", JSON.stringify(NEWSORTEDTOPFIVE));
               } else if (difficulty == "Medium") {
                    localStorage.setItem("topfivewallMD", JSON.stringify(NEWSORTEDTOPFIVE));
               } else if (difficulty == "Hard") {
                    localStorage.setItem("topfivewall", JSON.stringify(NEWSORTEDTOPFIVE));

               }
               
                break;
            }

        }
    }

    return amongTopfive;
}

ipcRenderer.on('externalData', (event, data) => {
    console.log('Renderer received data:', data);

    localStorage.setItem('gameDatas', JSON.stringify(data));
    port.write('z');

   
        setTimeout(() => {
            ipcRenderer.send('restart-app');
        }, 2000);
  
});

