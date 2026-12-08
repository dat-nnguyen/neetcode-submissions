class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let min = nums[0];

        for (let i = 1; i < nums.length; i++) {
            if (min > nums[i]) min = nums[i];
        }

        return min;
    }
}
