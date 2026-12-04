class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const freqs = new Map();

        for (let n of nums) {
            freqs.set(n, (freqs.get(n) ?? 0) + 1);
        }
        const n = nums.length
        const buckets = new Array(n + 1).fill(0);

        for (const [key, value] of freqs) {
            const freq = value;
            if (!buckets[freq]) buckets[freq] = [];
            buckets[freq].push(key);
        }

        let res = [];
        let idx = 0;
        for (let i = buckets.length - 1; i >= 0 && idx < k; i--) {
            if (buckets[i]) {
                for(let num of buckets[i]) {
                    res[idx++] = num;
                    if (idx === k) break;
                }
            }
        }
        return res;
    }
}
