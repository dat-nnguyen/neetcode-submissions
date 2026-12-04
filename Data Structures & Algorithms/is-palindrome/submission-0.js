class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let strs = [];
        for (let ch of s) {
            let x = ch.toLowerCase();
            if ((x >= 'a' && x <= 'z') || (x >= '0' && x <= '9')) strs.push(x);
        }
        let i = 0, j = strs.length - 1;
        while (i <= j) {
            if (strs[i] !== strs[j]) return false;
            i++; j--;
        } 
        return true;
    }
}