export function longestString(str1,str2){
    str1 = str1.trim();
    str2 = str2.trim();
    if(str2.length > str1.length){
        return str2;
    }
    return str1;
}