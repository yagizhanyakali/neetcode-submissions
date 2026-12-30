class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const map = new Map<string, number>();
        const result: string[][] = [];

        for (let str of strs){
            const sortedValue = str.split('').sort().join();
            const existingIndex = map.get(sortedValue);
            if (existingIndex !== undefined) {
                result[existingIndex].push(str)
            } else {
                result.push([str]);
                map.set(sortedValue, result.length - 1);
            }
        }

        return result;
    }
}
