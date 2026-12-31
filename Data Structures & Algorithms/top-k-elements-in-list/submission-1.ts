class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map<number, number>(); // number : quantity

        nums.forEach(num => {
            const existing = map.get(num);
            existing ? map.set(num, existing + 1) : map.set(num, 1)
        })

        const sortedMap = new Map([...map.entries()].sort((a,b) => b[1] - a[1]))
        return [...sortedMap.keys()].slice(0, k);
    }
}
