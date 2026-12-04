class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        if (nums.length <= 0) return 0;
        const seen = new Set();
        let temp = [];

        for (let n of nums) seen.add(n);
        for (const s of seen) temp.push(s);
        temp.sort((a, b) => a - b);

        let res = 1;
        let count = 1;
        for (let i = 1; i < temp.length; i++) {
            if (temp[i] - temp[i - 1] === 1) count++;
            else count = 1;
            res = Math.max(count, res);
        }
        return res;
    }
}