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
     * @return {void}
     */
    reorderList(head) {
        const getLength = (head) => {
            let temp = head;
            let count = 0;
            while (temp != null) {
                count++;
                temp = temp.next;
            }
            return count;
        }
        if (head === null) return head;

        const n = getLength(head);
        let dummy = new ListNode(-1, head);
        let current = head;
        let temp = head
        let stack = [];
        const middle = Math.ceil(n / 2); 
        for (let i = 0; i < middle; i++) {
            temp = temp.next;
        }
        while (temp !== null) {
            stack.push(temp);
            temp = temp.next;
        }
        while (stack.length !== 0) {
            let nextNode = current.next;
            let poppedNode = stack.pop();
            current.next = poppedNode;
            poppedNode.next = nextNode;

            current = nextNode;
        }
        current.next = null;
    }
}
