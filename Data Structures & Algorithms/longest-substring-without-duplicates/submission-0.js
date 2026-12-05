class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let seen = new Map();
        let res = 0;

        for (let right = 0, left = 0; right < s.length; right++) {
            let c = s.charAt(right);
            if (seen.has(c)) left = Math.max(left, seen.get(c) + 1);
            seen.set(c, right);
            res = Math.max(res, right - left + 1);
        }

        return res;
    }
}
