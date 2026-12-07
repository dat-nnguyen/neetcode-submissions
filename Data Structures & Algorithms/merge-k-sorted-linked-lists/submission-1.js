/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        if (lists.length === 0) return null;

        const minHeap = new MinPriorityQueue((node) => node.val);

        for (let i = 0; i < lists.length; i++) {
            if (lists[i] !== null) {
                minHeap.enqueue(lists[i]);
            }
        } 
        let dummy = new ListNode(-1);
        let prev = dummy;

        while(minHeap.size() !== 0) {
            let current = minHeap.dequeue();
            prev.next = current;
            prev = current;

            if (current.next != null) {
                minHeap.enqueue(current.next);
            }
        }
        return dummy.next;
    }
}
