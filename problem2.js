function  onlyCharacter( str ) {
    if(typeof str !=="string"){
        return "Invalid";
    }
    let result=str.toUpperCase();
    let final=result.split(" ");
    let give=final.join("");
    return give;
}


