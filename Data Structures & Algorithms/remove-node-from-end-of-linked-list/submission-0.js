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
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let dummy = new ListNode(-1, head);

        if (head === null) return head;

        const getLength = (head) => {
            let temp = head;
            let count = 0;
            while (temp !== null) {
                count++;
                temp = temp.next;
            }
            return count 
        }

        const length = getLength(head);
        const endFromLeft = length - n;
        let curr = dummy;
        
        for (let i = 0; i < endFromLeft; i++) {
            curr = curr.next;
        } 

        curr.next = curr.next.next;
        return dummy.next;
    }
}
