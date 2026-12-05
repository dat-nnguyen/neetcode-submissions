class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let l = 0;
        let r = heights.length - 1;
        let res = 0;

        while (l <= r) {
            let width = r - l;
            let height = Math.min(heights[r], heights[l]);
            let area = width * height;
            res = Math.max(res, area);
            if (heights[r] > heights [l]) {
                l++;
            } else {
                r--; 
            }
        } 
        return res;
    }
}
