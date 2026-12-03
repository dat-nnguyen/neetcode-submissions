class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const arr = [];
        for (let i = 0; i < nums.length; i++) {
            for (let j = 0; j < nums.length; j++) {
                if ((nums[i] + nums[j]) === target && i !== j) {
                    return [i, j];
                } 
            }
        }
        return [];
    }
}
