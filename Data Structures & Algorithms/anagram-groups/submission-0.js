class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();

        for (let i = 0; i < strs.length; i++) {
            let key = strs[i].split("").sort().join("");

            if (!map.has(key)) {
                map.set(key, [strs[i]])
            } else {
                const current = map.get(key);
                current.push(strs[i])
            }

        }

        return Array.from(map.values())
    }
}
