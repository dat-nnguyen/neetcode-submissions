class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let buyPrice = prices[0];
        let prof = 0;

        for (let i = 1; i < prices.length; i++) {
            if (buyPrice > prices[i]) buyPrice = prices[i];
            prof = Math.max(prof, prices[i] - buyPrice);
        }

        return prof;
    }
}
