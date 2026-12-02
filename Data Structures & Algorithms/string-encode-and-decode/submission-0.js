class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let result = [];
        for (let i = 0; i < strs.length;  i++) {
            result.push(`${strs[i].length}#${strs[i]}`)
        }
       
        return result.join("")
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let result =  [];
        
        for (let i = 0; i < str.length; i++) {
            const hashIndex = str.indexOf("#", i);
            const wordLength = Number(str.slice(i, hashIndex));
           result.push(str.slice(hashIndex + 1, wordLength + hashIndex + 1)) 
           i = wordLength + hashIndex
            
        }
        return result
    }
}
