//  Problem - 1

function totalFine( fare ) {  
    if(typeof fare !=="number" || fare<1){
        return "Invalid";
    }
    let fine=fare+ fare*(20/100) + 30;
    return fine;
}

// Problem - 2
function  onlyCharacter( str ) {
    if(typeof str !=="string"){
        return "Invalid";
    }
    let result=str.toUpperCase();
    let final=result.split(" ");
    let give=final.join("");
    return give;
}

// Problem - 3

function  bestTeam( player1, player2 ) {
    if(typeof player1 && typeof player2 !== "object"){
        return "Invalid";
    }
    let team1Result=player1.foul+ player1.cardY+ player1.cardR;
    let team2Result=player2.foul+ player2.cardY+ player2.cardR;

    if(team1Result === team2Result){
        return "Tie";
    }
    else if(team1Result<team2Result){
        return player1.name;
    }
    else{
        return player2.name;
    }
}

// Problem - 4 

function  isSame(arr1 , arr2 ) {
    if(!Array.isArray(arr1) || !Array.isArray(arr2)){
        return "Invalid";
    }
    for(let i=0; i<arr1.length; i++){
        if(arr1[i] !== arr2[i]){
            return false;
        }
    }
    if(arr1.length !== arr2.length){
        return false;
    }
    return true;
}

// Problem - 5 

function  resultReport( marks ) {
    if(!Array.isArray(marks)){
        return "Invalid";
    }
    let resultInformation={};
    let sum=0
    let size=marks.length;
    let passed=0;
    let failed=0;
    for(let number of marks){
        sum=sum+number;
    }
    let average=Math.round(sum/size);

   for(let number of marks){
     if(number>=40){
        passed++
    }
    else{
        failed++;
    }
   }
    resultInformation.finalScore=average;
    resultInformation.pass=passed;
    resultInformation.fail=failed;
    return resultInformation;
}
