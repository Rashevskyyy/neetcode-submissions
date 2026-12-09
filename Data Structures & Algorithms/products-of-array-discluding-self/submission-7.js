class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const result = [];
            let sum = 1;
            let sum2 = 1;

        for (let i = 0; i < nums.length; i++) {
            result.push(sum);
            sum *= nums[i]
        }

         for (let j = nums.length - 1; j >= 0; j--) {
           
            result[j] =  result[j] * sum2
            sum2 *= nums[j]
            
        }



        return result
    }
}
