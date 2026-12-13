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
     * @return {number[][]}
     */
    levelOrder(root) {
        if (!root) return [];
        let res = [];

        const traverse = (node, level) => {
            if (!node) return;
            if (!res[level]) res[level] = [];
            
            res[level].push(node.val);

            traverse(node.left, level + 1);
            traverse(node.right, level + 1);
        }

        traverse(root, 0);
        return res;
    }
}
