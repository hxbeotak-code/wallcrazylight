const padNumber = (n, l) => `${n}`.padStart(l, '0');
//const padNumberThree = (n, l) => `${n}`.padStart(l, '0000');
const padNumberThree = (n, l) => `${n}`.padStart(l, '000');
function padTo2Digits(num) {
    return num.toString().padStart(2, '0');
  }

function showScore(sc) {
    if(sc >=0){
        return padNumberThree(sc,4);
    }else{
        sc = -1 * Number(sc);
        return "-" + padNumberThree(sc,3);
    }
   
}

function sumArray(array){
    const sum = array.reduce((acc, current) => acc + current, 0);
    return sum;
}

function sortedObject(obj) {
    return Object.keys(obj).sort(function (a, b) { return obj[a] - obj[b] })
}


/*
const topFivePlayersWallCrazy = [
    {
        "pseudo": "Feju",
        "score": 88
    },
    {
        "pseudo": "Nicko",
        "score": 81
    },
    {
        "pseudo": "Aliou",
        "score": 55
    },
    {
        "pseudo": "etienne",
        "score": 36
    },
    {
        "pseudo": "Rita",
        "score": 33
    }
  ]*/

  //localStorage.setItem("topfivewallES", JSON.stringify(topFivePlayersWallCrazy));
 // localStorage.setItem("topfivewallMD", JSON.stringify(topFivePlayersWallCrazy));
 // localStorage.setItem("topfivewall", JSON.stringify(topFivePlayersWallCrazy));
var TOPFIVE = [];
var SORTEDTOPFIVE = [];