class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {// naive recursion
        let memoi = Array.from({ length: m }, () => new Array(n).fill(-1));

        const dfs = (i, j, a, b) => {
            if (i === a - 1 && j === b - 1) return 1; // reach the bottom right
            if (i >= a || j >= b) return 0; // out of bound
            if (memoi[i][j] !== -1) return memoi[i][j];
            memoi[i][j] = dfs(i + 1, j, a, b) + dfs(i,  j + 1, a, b); 
            return memoi[i][j]
        }

        return dfs(0, 0, m, n);
    }
}
