class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let stack = [];

        for (let i = 0; i < s.length; i++) {
            if (s.charAt(i) === '(' || s.charAt(i) === '[' || s.charAt(i) === '{') {
                stack.push(s.charAt(i));
            } else {
                if (stack.length === 0) return false;

                if (s.charAt(i) === ')') {
                    if (stack.pop() !== '(') return false; 
                } else if (s.charAt(i) === ']') {
                    if (stack.pop() !== '[') return false;
                } else if (s.charAt(i) === '}') {
                    if (stack.pop() !== '{') return false;
                }
            }
        }
        return stack.length === 0;
    }
}
