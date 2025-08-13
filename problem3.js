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

