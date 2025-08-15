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

console.log(onlyCharacter(" h e llo wor ld"));