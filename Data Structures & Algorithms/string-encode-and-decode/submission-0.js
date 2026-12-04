class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encoded_string = [];
        for (const s of strs) {
            encoded_string.push(`${s.length}#${s}`);
        }
        return encoded_string.join('');
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let decoded_strs = [], i = 0;

        while (i < str.length) {
            let j = i;
            while (str[j] !== '#') j += 1;
            let length = +str.substring(i, j);
            decoded_strs.push(str.substring(j + 1, j + 1 + length));

            i = j + 1 + length; 
        }
        return decoded_strs;
    }
}
