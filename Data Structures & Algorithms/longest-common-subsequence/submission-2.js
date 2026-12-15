class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1, text2) { // recursion + memoi
        const m = text1.length;
        const n = text2.length; 
        const memoi = Array.from({ length: m }, () => new Array(n).fill(-1));

        const dfs = (i, j, s1, s2) => {
            if (i === s1.length || j === s2.length) return 0;
            if (memoi[i][j] !== -1) return memoi[i][j];
            if (s1.charAt(i) === s2.charAt(j)) return memoi[i][j] = 1 + dfs(i + 1, j + 1, s1, s2);

            memoi[i][j] = Math.max(dfs(i + 1, j, s1, s2), dfs(i, j + 1, s1, s2));
            return memoi[i][j];
        }
        dfs(0, 0, text1, text2);
        return memoi[0][0];
    }
}
