/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        if (!root) return 0;

        let res = 0;

        const traverse = (node) => {
            if (!node) return;
            traverse(node.left);
            k--;

            if (k === 0) {
                res = node.val;
                return
            }; 
            traverse(node.right);
        } 

        traverse(root); 
        return res;
    }
}
