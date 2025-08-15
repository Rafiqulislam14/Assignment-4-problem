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

console.log(bestTeam(
  { name: "Germany", foul: 12, cardY: 0, cardR: 0 },
  { name: "Sweden", foul: 7, cardY: 4, cardR: 1 }
));
