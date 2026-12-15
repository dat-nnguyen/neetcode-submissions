class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {
        let prev = new Array(n); // row below;
        let curr = new Array(n); // curr below;

        for (let j = 0; j < n; j++) prev[j] = 1;

        for (let i = m - 2; i >= 0; i--) {
            for (let j = n - 1; j >= 0; j--) {
                if (j === n - 1) curr[j] = 1;
                else curr[j] = curr[j + 1] + prev[j];
            }
            prev = curr;
        }
        return prev[0];
    }
}
