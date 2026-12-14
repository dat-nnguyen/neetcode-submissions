class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        let prev1 = 2;
        let prev2 = 1

        if (n === 1) return 1;
        if (n === 2) return 2;
        for (let i = 3; i <= n; i++) {
            let res = prev1 + prev2;
            prev2 = prev1;
            prev1 = res;
        }
        return prev1;
    }
}
