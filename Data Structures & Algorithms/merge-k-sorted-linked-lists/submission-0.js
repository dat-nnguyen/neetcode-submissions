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
        let arr = [];
        for (const head of lists) {
            let node = head;
            while (node !== null) {
                arr.push(node.val);
                node = node.next;
            }
        }
        arr.sort((a, b) => a - b);

        let dummy = new ListNode();
        let current = dummy;
        for (const val of arr) {
            current.next = new ListNode(val);
            current = current.next;
        }
        return dummy.next;
    }
}
