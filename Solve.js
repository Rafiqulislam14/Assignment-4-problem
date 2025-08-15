function totalFine( fare ){
  if(typeof fare !== "number"|| fare <= 0){
    return "Invalid";
  }
  const fine = fare + (fare*20)/100+30;
  return fine; 
}


function  onlyCharacter( str ){
    if(typeof str !== "string"){
        return "Invalid";
    }
    const cleanedStr= str.replace(/[^a-zA-Z0-9\-@.]/g, '');
    const result = cleanedStr.toUpperCase();
    if(result.length === 0 ){
        return "Invalid";
    }
    return result;
}


function  bestTeam(player1, player2){
    if(
        typeof player1 !== "object"|| player1 === null||
        typeof player2 !== "object"|| player2 === null
    )
    {
        return "Invalid";
    }
    const requiredProps = ["name", "foul", "cardY", "cardR"];
    for(let prop of requiredProps){
        if(!(prop in player1)|| !(prop in player2)){
            return "Invalid";
        }
    }
    const player1Score = player1.foul + player1.cardY + player1.cardR;
    const player2Score = player2.foul + player2.cardY + player2.cardR;
    if (player1Score > player2Score){
        return player1.name;
    }
    else if(player2Score > player1Score){
        return player2.name;
    }
    else{
        return "Tie";
    }
}


function  isSame(arr1 , arr2 ){
    if(!Array.isArray(arr1)|| !Array.isArray(arr2)){
        return "Invalid";
    }
    if(arr1.length !== arr2.length){
        return false;
    }
    for(let i = 0; i < arr1.length;i++){
        if (arr1[i] !== arr2[i]) {
            return false
        }
    }
    return true;
}


function  resultReport( marks ){
    if(!Array.isArray(marks)){
        return "Invalid";
    }
    for(let mark of marks){
        if(typeof mark !== "number"){
            return "Invalid"
        }
    }
    if(marks.length===0){
        return{
            finalScore: 0,
            pass: 0,
            fail: 0
        };
    }
    let total = 0;
    let passCount = 0;
    let failCount = 0;

    for(let mark of marks){
        total+= mark;
        if(mark>=40){
            passCount++;
        }
        else{
            failCount++;
        }
    }
    const average = Math.round(total/ marks.length);
    return{
        finalScore: average,
        pass: passCount,
        fail: failCount
    };
}