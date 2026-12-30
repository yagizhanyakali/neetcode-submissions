class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const prevMap = new Map<number, number>(); // number : index
        for(let i = 0; i < nums.length; i++){
            const result = target - nums[i];
            if (prevMap.has(result)) {
                return [prevMap.get(result), i];
            }

            prevMap.set(nums[i], i);
        }

        return [];
    }
}
