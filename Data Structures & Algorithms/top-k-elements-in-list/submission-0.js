class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();

        for (let i = 0; i < nums.length; i++) {
            if (map.has(nums[i])) {
                const currentCount = map.get(nums[i]) || 0;
                map.set(nums[i], currentCount + 1);
            } else {
                map.set(nums[i], 1);
            }
        }

        const pairs = Array.from(map).sort((a, b) => b[1] - a[1]);
        const topPairs = pairs.slice(0, k);

        return topPairs.map(t => {
            return [t[0]]
        })
        
    }
}
