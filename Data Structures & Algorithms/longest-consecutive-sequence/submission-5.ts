class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        if(!nums.length){
            return 0;
        }

        const numberSet = new Set(nums);
        let result = 1;

        for(let num of numberSet.values()){
            const hasPrevValue = numberSet.has(num - 1);
            if(!hasPrevValue){
                let sequence = 1;
                let hasSequenceValue = numberSet.has(num + sequence);

                while(hasSequenceValue){
                    sequence++;
                    hasSequenceValue = numberSet.has(num + sequence);
                }

                if(sequence >= result){
                    result = sequence
                }
            }
        }

        return result;
    }
}
