class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const freq = new Map();

        for (let n of nums) {
            freq.set(n, (freq.get(n) ?? 0) + 1);
        }
        const maxHeap = new PriorityQueue(
            (a, b) => freq.get(b) - freq.get(a)
        );

        for (const key of freq.keys()) {
            maxHeap.enqueue(key);
        }

        let res = [];
        for (let i = 0; i < k; i++) {
            res.push(maxHeap.dequeue());
        }

        return res;
    }
}
