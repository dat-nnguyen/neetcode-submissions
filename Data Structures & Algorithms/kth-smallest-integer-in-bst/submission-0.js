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
        let arr = [];

        const traverse = (node) => {
            if (!node) return 0;

            arr.push(node.val);
            traverse(node.left);
            traverse(node.right);
        }
        traverse(root);
        k--;
        
        arr.sort((a, b) => a - b);

        return arr[k];
    }
}
