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
            let sortedString = [...strs[i]].sort().join('');;
            if (!map.has(sortedString)) {
                map.set(sortedString, [strs[i]]);
            } else {
                map.get(sortedString).push(strs[i]);
            }
        }
        for (const value of map.values()) result.push(value);
        return result;
    }
}
