class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();
        const n = strs.length;
        let result = [];
        for (let i = 0; i < n; i++) {
            let count = new Array(26).fill(0);

            for (const c of strs[i]) {
                count[c.charCodeAt(0) - 97]++;
            }

            let key = count.join('%');
            if (!map.has(key)) map.set(key, [strs[i]]);
            else map.get(key).push(strs[i]);
        }
        for (const value of map.values()) result.push(value);
        return result;
    }
}
