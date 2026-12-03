class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let set = new Set();

        for (let n of nums) set.add(n);

        return set.size !== nums.length;
    }
}
