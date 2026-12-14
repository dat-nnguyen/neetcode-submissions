class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        let memoi = new Array(n + 1).fill(-1);

        const solve = k => {
            if (memoi[k] !== -1) return memoi[k];
            memoi[1] = 1;
            memoi[2] = 2;

            if (k === 1) return 1;
            if (k === 2) return 2;
            
            let res = solve(k - 1) + solve(k - 2);
            memoi[k] = res
            return memoi[k];
        }

        solve(n);
        return memoi[n];
    }
}
