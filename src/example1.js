export function longestString(str1,str2){
    str1 = str1.trim();
    str2 = str2.trim();
    if(str2.length > str1.length){
        return str2;
    }
    return str1;
}

export function ispriime(num){
    if(typeof num != 'number' ){
        throw new Error('Input must be a number');
    }
    if(num <= 1){
        return false;
    }
    for(let i = 2; i <= Math.sqrt(num); i++){
        if(num % i === 0){
            return false;
        }
    }
    return true;
}