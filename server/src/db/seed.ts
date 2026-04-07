import { db } from "./index.js";
import { problems, testCases } from "./schema.js";
import { eq } from "drizzle-orm";

const seedProblems = [
  {
    title: "Two Sum",
    slug: "two-sum",
    difficulty: "Easy",
    description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.\n\nYou may assume that each input would have **exactly one solution**, and you may not use the same element twice.\n\nYou can return the answer in any order.`,
    examples: `**Example 1:**\n\`\`\`\nInput: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nExplanation: Because nums[0] + nums[1] == 9, we return [0, 1].\n\`\`\`\n\n**Example 2:**\n\`\`\`\nInput: nums = [3,2,4], target = 6\nOutput: [1,2]\n\`\`\`\n\n**Example 3:**\n\`\`\`\nInput: nums = [3,3], target = 6\nOutput: [0,1]\n\`\`\``,
    constraints: `- 2 <= nums.length <= 10^4\n- -10^9 <= nums[i] <= 10^9\n- -10^9 <= target <= 10^9\n- Only one valid answer exists.`,
    hints: ["Try using a hash map to store values you've seen.", "For each element, check if target - element exists in the map."],
    tags: ["Array", "Hash Table"],
    starterCode: {
      javascript: `/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nfunction twoSum(nums, target) {\n  // Write your solution here\n  \n}`,
      python: `def twoSum(nums, target):\n    \"\"\"\n    :type nums: List[int]\n    :type target: int\n    :rtype: List[int]\n    \"\"\"\n    # Write your solution here\n    pass`,
      typescript: `function twoSum(nums: number[], target: number): number[] {\n  // Write your solution here\n  \n}`
    },
    testCasesData: [
      { input: JSON.stringify({ nums: [2,7,11,15], target: 9 }), expectedOutput: "[0,1]", isHidden: false, orderIndex: 0 },
      { input: JSON.stringify({ nums: [3,2,4], target: 6 }), expectedOutput: "[1,2]", isHidden: false, orderIndex: 1 },
      { input: JSON.stringify({ nums: [3,3], target: 6 }), expectedOutput: "[0,1]", isHidden: false, orderIndex: 2 },
      { input: JSON.stringify({ nums: [1,2,3,4,5], target: 9 }), expectedOutput: "[3,4]", isHidden: true, orderIndex: 3 },
      { input: JSON.stringify({ nums: [-1,-2,-3,-4,-5], target: -8 }), expectedOutput: "[2,4]", isHidden: true, orderIndex: 4 },
    ]
  },
  {
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    difficulty: "Easy",
    description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.`,
    examples: `**Example 1:**\n\`\`\`\nInput: s = "()"\nOutput: true\n\`\`\`\n\n**Example 2:**\n\`\`\`\nInput: s = "()[]{}"\nOutput: true\n\`\`\`\n\n**Example 3:**\n\`\`\`\nInput: s = "(]"\nOutput: false\n\`\`\``,
    constraints: `- 1 <= s.length <= 10^4\n- s consists of parentheses only '()[]{}'.`,
    hints: ["Use a stack data structure.", "When you encounter a closing bracket, check if the top of the stack is the matching opening bracket."],
    tags: ["String", "Stack"],
    starterCode: {
      javascript: `/**\n * @param {string} s\n * @return {boolean}\n */\nfunction isValid(s) {\n  // Write your solution here\n  \n}`,
      python: `def isValid(s):\n    \"\"\"\n    :type s: str\n    :rtype: bool\n    \"\"\"\n    # Write your solution here\n    pass`,
      typescript: `function isValid(s: string): boolean {\n  // Write your solution here\n  \n}`
    },
    testCasesData: [
      { input: JSON.stringify({ s: "()" }), expectedOutput: "true", isHidden: false, orderIndex: 0 },
      { input: JSON.stringify({ s: "()[]{}" }), expectedOutput: "true", isHidden: false, orderIndex: 1 },
      { input: JSON.stringify({ s: "(]" }), expectedOutput: "false", isHidden: false, orderIndex: 2 },
      { input: JSON.stringify({ s: "([)]" }), expectedOutput: "false", isHidden: true, orderIndex: 3 },
      { input: JSON.stringify({ s: "{[]}" }), expectedOutput: "true", isHidden: true, orderIndex: 4 },
    ]
  },
  {
    title: "Reverse Linked List",
    slug: "reverse-linked-list",
    difficulty: "Easy",
    description: `Given the \`head\` of a singly linked list, reverse the list, and return the reversed list.\n\nA linked list can be represented as an array for input/output purposes.`,
    examples: `**Example 1:**\n\`\`\`\nInput: head = [1,2,3,4,5]\nOutput: [5,4,3,2,1]\n\`\`\`\n\n**Example 2:**\n\`\`\`\nInput: head = [1,2]\nOutput: [2,1]\n\`\`\`\n\n**Example 3:**\n\`\`\`\nInput: head = []\nOutput: []\n\`\`\``,
    constraints: `- The number of nodes in the list is the range [0, 5000].\n- -5000 <= Node.val <= 5000`,
    hints: ["Think about using three pointers: prev, current, next.", "Iteratively reverse the pointers."],
    tags: ["Linked List", "Recursion"],
    starterCode: {
      javascript: `/**\n * @param {number[]} head\n * @return {number[]}\n */\nfunction reverseList(head) {\n  // Write your solution here\n  // For simplicity, input/output are arrays\n  \n}`,
      python: `def reverseList(head):\n    \"\"\"\n    :type head: List[int]\n    :rtype: List[int]\n    \"\"\"\n    # Write your solution here\n    # For simplicity, input/output are arrays\n    pass`,
      typescript: `function reverseList(head: number[]): number[] {\n  // Write your solution here\n  // For simplicity, input/output are arrays\n  \n}`
    },
    testCasesData: [
      { input: JSON.stringify({ head: [1,2,3,4,5] }), expectedOutput: "[5,4,3,2,1]", isHidden: false, orderIndex: 0 },
      { input: JSON.stringify({ head: [1,2] }), expectedOutput: "[2,1]", isHidden: false, orderIndex: 1 },
      { input: JSON.stringify({ head: [] }), expectedOutput: "[]", isHidden: false, orderIndex: 2 },
      { input: JSON.stringify({ head: [1] }), expectedOutput: "[1]", isHidden: true, orderIndex: 3 },
    ]
  },
  {
    title: "Maximum Subarray",
    slug: "maximum-subarray",
    difficulty: "Medium",
    description: `Given an integer array \`nums\`, find the subarray with the largest sum, and return its sum.\n\nA **subarray** is a contiguous non-empty sequence of elements within an array.`,
    examples: `**Example 1:**\n\`\`\`\nInput: nums = [-2,1,-3,4,-1,2,1,-5,4]\nOutput: 6\nExplanation: The subarray [4,-1,2,1] has the largest sum 6.\n\`\`\`\n\n**Example 2:**\n\`\`\`\nInput: nums = [1]\nOutput: 1\nExplanation: The subarray [1] has the largest sum 1.\n\`\`\`\n\n**Example 3:**\n\`\`\`\nInput: nums = [5,4,-1,7,8]\nOutput: 23\nExplanation: The subarray [5,4,-1,7,8] has the largest sum 23.\n\`\`\``,
    constraints: `- 1 <= nums.length <= 10^5\n- -10^4 <= nums[i] <= 10^4`,
    hints: ["Think about Kadane's algorithm.", "At each position, decide whether to extend the current subarray or start a new one."],
    tags: ["Array", "Dynamic Programming", "Divide and Conquer"],
    starterCode: {
      javascript: `/**\n * @param {number[]} nums\n * @return {number}\n */\nfunction maxSubArray(nums) {\n  // Write your solution here\n  \n}`,
      python: `def maxSubArray(nums):\n    \"\"\"\n    :type nums: List[int]\n    :rtype: int\n    \"\"\"\n    # Write your solution here\n    pass`,
      typescript: `function maxSubArray(nums: number[]): number {\n  // Write your solution here\n  \n}`
    },
    testCasesData: [
      { input: JSON.stringify({ nums: [-2,1,-3,4,-1,2,1,-5,4] }), expectedOutput: "6", isHidden: false, orderIndex: 0 },
      { input: JSON.stringify({ nums: [1] }), expectedOutput: "1", isHidden: false, orderIndex: 1 },
      { input: JSON.stringify({ nums: [5,4,-1,7,8] }), expectedOutput: "23", isHidden: false, orderIndex: 2 },
      { input: JSON.stringify({ nums: [-1] }), expectedOutput: "-1", isHidden: true, orderIndex: 3 },
      { input: JSON.stringify({ nums: [-2,-1] }), expectedOutput: "-1", isHidden: true, orderIndex: 4 },
    ]
  },
  {
    title: "Longest Substring Without Repeating Characters",
    slug: "longest-substring-without-repeating",
    difficulty: "Medium",
    description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    examples: `**Example 1:**\n\`\`\`\nInput: s = "abcabcbb"\nOutput: 3\nExplanation: The answer is "abc", with the length of 3.\n\`\`\`\n\n**Example 2:**\n\`\`\`\nInput: s = "bbbbb"\nOutput: 1\nExplanation: The answer is "b", with the length of 1.\n\`\`\`\n\n**Example 3:**\n\`\`\`\nInput: s = "pwwkew"\nOutput: 3\nExplanation: The answer is "wke", with the length of 3.\n\`\`\``,
    constraints: `- 0 <= s.length <= 5 * 10^4\n- s consists of English letters, digits, symbols and spaces.`,
    hints: ["Use a sliding window approach.", "Use a Set or Map to track characters in the current window."],
    tags: ["Hash Table", "String", "Sliding Window"],
    starterCode: {
      javascript: `/**\n * @param {string} s\n * @return {number}\n */\nfunction lengthOfLongestSubstring(s) {\n  // Write your solution here\n  \n}`,
      python: `def lengthOfLongestSubstring(s):\n    \"\"\"\n    :type s: str\n    :rtype: int\n    \"\"\"\n    # Write your solution here\n    pass`,
      typescript: `function lengthOfLongestSubstring(s: string): number {\n  // Write your solution here\n  \n}`
    },
    testCasesData: [
      { input: JSON.stringify({ s: "abcabcbb" }), expectedOutput: "3", isHidden: false, orderIndex: 0 },
      { input: JSON.stringify({ s: "bbbbb" }), expectedOutput: "1", isHidden: false, orderIndex: 1 },
      { input: JSON.stringify({ s: "pwwkew" }), expectedOutput: "3", isHidden: false, orderIndex: 2 },
      { input: JSON.stringify({ s: "" }), expectedOutput: "0", isHidden: true, orderIndex: 3 },
      { input: JSON.stringify({ s: " " }), expectedOutput: "1", isHidden: true, orderIndex: 4 },
    ]
  },
  {
    title: "Container With Most Water",
    slug: "container-with-most-water",
    difficulty: "Medium",
    description: `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the i-th line are \`(i, 0)\` and \`(i, height[i])\`.\n\nFind two lines that together with the x-axis form a container, such that the container contains the most water.\n\nReturn the maximum amount of water a container can store.\n\n**Notice** that you may not slant the container.`,
    examples: `**Example 1:**\n\`\`\`\nInput: height = [1,8,6,2,5,4,8,3,7]\nOutput: 49\nExplanation: The max area is between index 1 and 8.\n\`\`\`\n\n**Example 2:**\n\`\`\`\nInput: height = [1,1]\nOutput: 1\n\`\`\``,
    constraints: `- n == height.length\n- 2 <= n <= 10^5\n- 0 <= height[i] <= 10^4`,
    hints: ["Use a two-pointer approach.", "Start with the widest container and move the shorter line inward."],
    tags: ["Array", "Two Pointers", "Greedy"],
    starterCode: {
      javascript: `/**\n * @param {number[]} height\n * @return {number}\n */\nfunction maxArea(height) {\n  // Write your solution here\n  \n}`,
      python: `def maxArea(height):\n    \"\"\"\n    :type height: List[int]\n    :rtype: int\n    \"\"\"\n    # Write your solution here\n    pass`,
      typescript: `function maxArea(height: number[]): number {\n  // Write your solution here\n  \n}`
    },
    testCasesData: [
      { input: JSON.stringify({ height: [1,8,6,2,5,4,8,3,7] }), expectedOutput: "49", isHidden: false, orderIndex: 0 },
      { input: JSON.stringify({ height: [1,1] }), expectedOutput: "1", isHidden: false, orderIndex: 1 },
      { input: JSON.stringify({ height: [4,3,2,1,4] }), expectedOutput: "16", isHidden: true, orderIndex: 2 },
      { input: JSON.stringify({ height: [1,2,1] }), expectedOutput: "2", isHidden: true, orderIndex: 3 },
    ]
  },
  {
    title: "Merge Intervals",
    slug: "merge-intervals",
    difficulty: "Medium",
    description: `Given an array of \`intervals\` where \`intervals[i] = [start_i, end_i]\`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.`,
    examples: `**Example 1:**\n\`\`\`\nInput: intervals = [[1,3],[2,6],[8,10],[15,18]]\nOutput: [[1,6],[8,10],[15,18]]\nExplanation: Since intervals [1,3] and [2,6] overlap, merge them into [1,6].\n\`\`\`\n\n**Example 2:**\n\`\`\`\nInput: intervals = [[1,4],[4,5]]\nOutput: [[1,5]]\nExplanation: Intervals [1,4] and [4,5] are considered overlapping.\n\`\`\``,
    constraints: `- 1 <= intervals.length <= 10^4\n- intervals[i].length == 2\n- 0 <= start_i <= end_i <= 10^4`,
    hints: ["Sort the intervals by start time.", "Iterate and merge overlapping intervals."],
    tags: ["Array", "Sorting"],
    starterCode: {
      javascript: `/**\n * @param {number[][]} intervals\n * @return {number[][]}\n */\nfunction merge(intervals) {\n  // Write your solution here\n  \n}`,
      python: `def merge(intervals):\n    \"\"\"\n    :type intervals: List[List[int]]\n    :rtype: List[List[int]]\n    \"\"\"\n    # Write your solution here\n    pass`,
      typescript: `function merge(intervals: number[][]): number[][] {\n  // Write your solution here\n  \n}`
    },
    testCasesData: [
      { input: JSON.stringify({ intervals: [[1,3],[2,6],[8,10],[15,18]] }), expectedOutput: "[[1,6],[8,10],[15,18]]", isHidden: false, orderIndex: 0 },
      { input: JSON.stringify({ intervals: [[1,4],[4,5]] }), expectedOutput: "[[1,5]]", isHidden: false, orderIndex: 1 },
      { input: JSON.stringify({ intervals: [[1,4],[0,4]] }), expectedOutput: "[[0,4]]", isHidden: true, orderIndex: 2 },
      { input: JSON.stringify({ intervals: [[1,4],[2,3]] }), expectedOutput: "[[1,4]]", isHidden: true, orderIndex: 3 },
    ]
  },
  {
    title: "Climbing Stairs",
    slug: "climbing-stairs",
    difficulty: "Easy",
    description: `You are climbing a staircase. It takes \`n\` steps to reach the top.\n\nEach time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?`,
    examples: `**Example 1:**\n\`\`\`\nInput: n = 2\nOutput: 2\nExplanation: There are two ways: 1+1 and 2.\n\`\`\`\n\n**Example 2:**\n\`\`\`\nInput: n = 3\nOutput: 3\nExplanation: There are three ways: 1+1+1, 1+2, and 2+1.\n\`\`\``,
    constraints: `- 1 <= n <= 45`,
    hints: ["This is a Fibonacci-like sequence.", "dp[i] = dp[i-1] + dp[i-2]"],
    tags: ["Math", "Dynamic Programming", "Memoization"],
    starterCode: {
      javascript: `/**\n * @param {number} n\n * @return {number}\n */\nfunction climbStairs(n) {\n  // Write your solution here\n  \n}`,
      python: `def climbStairs(n):\n    \"\"\"\n    :type n: int\n    :rtype: int\n    \"\"\"\n    # Write your solution here\n    pass`,
      typescript: `function climbStairs(n: number): number {\n  // Write your solution here\n  \n}`
    },
    testCasesData: [
      { input: JSON.stringify({ n: 2 }), expectedOutput: "2", isHidden: false, orderIndex: 0 },
      { input: JSON.stringify({ n: 3 }), expectedOutput: "3", isHidden: false, orderIndex: 1 },
      { input: JSON.stringify({ n: 5 }), expectedOutput: "8", isHidden: true, orderIndex: 2 },
      { input: JSON.stringify({ n: 10 }), expectedOutput: "89", isHidden: true, orderIndex: 3 },
    ]
  },
  {
    title: "Binary Search",
    slug: "binary-search",
    difficulty: "Easy",
    description: `Given an array of integers \`nums\` which is sorted in ascending order, and an integer \`target\`, write a function to search \`target\` in \`nums\`. If \`target\` exists, then return its index. Otherwise, return \`-1\`.\n\nYou must write an algorithm with O(log n) runtime complexity.`,
    examples: `**Example 1:**\n\`\`\`\nInput: nums = [-1,0,3,5,9,12], target = 9\nOutput: 4\nExplanation: 9 exists in nums and its index is 4.\n\`\`\`\n\n**Example 2:**\n\`\`\`\nInput: nums = [-1,0,3,5,9,12], target = 2\nOutput: -1\nExplanation: 2 does not exist in nums so return -1.\n\`\`\``,
    constraints: `- 1 <= nums.length <= 10^4\n- -10^4 < nums[i], target < 10^4\n- All the integers in nums are unique.\n- nums is sorted in ascending order.`,
    hints: ["Use two pointers: left and right.", "Calculate mid = Math.floor((left + right) / 2) and compare."],
    tags: ["Array", "Binary Search"],
    starterCode: {
      javascript: `/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number}\n */\nfunction search(nums, target) {\n  // Write your solution here\n  \n}`,
      python: `def search(nums, target):\n    \"\"\"\n    :type nums: List[int]\n    :type target: int\n    :rtype: int\n    \"\"\"\n    # Write your solution here\n    pass`,
      typescript: `function search(nums: number[], target: number): number {\n  // Write your solution here\n  \n}`
    },
    testCasesData: [
      { input: JSON.stringify({ nums: [-1,0,3,5,9,12], target: 9 }), expectedOutput: "4", isHidden: false, orderIndex: 0 },
      { input: JSON.stringify({ nums: [-1,0,3,5,9,12], target: 2 }), expectedOutput: "-1", isHidden: false, orderIndex: 1 },
      { input: JSON.stringify({ nums: [5], target: 5 }), expectedOutput: "0", isHidden: true, orderIndex: 2 },
      { input: JSON.stringify({ nums: [2,5], target: 5 }), expectedOutput: "1", isHidden: true, orderIndex: 3 },
    ]
  },
  {
    title: "Trapping Rain Water",
    slug: "trapping-rain-water",
    difficulty: "Hard",
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is \`1\`, compute how much water it can trap after raining.`,
    examples: `**Example 1:**\n\`\`\`\nInput: height = [0,1,0,2,1,0,1,3,2,1,2,1]\nOutput: 6\nExplanation: The elevation map can trap 6 units of rain water.\n\`\`\`\n\n**Example 2:**\n\`\`\`\nInput: height = [4,2,0,3,2,5]\nOutput: 9\n\`\`\``,
    constraints: `- n == height.length\n- 1 <= n <= 2 * 10^4\n- 0 <= height[i] <= 10^5`,
    hints: ["Think about what determines the water level at each position.", "Use two pointers or precompute left_max and right_max arrays."],
    tags: ["Array", "Two Pointers", "Dynamic Programming", "Stack"],
    starterCode: {
      javascript: `/**\n * @param {number[]} height\n * @return {number}\n */\nfunction trap(height) {\n  // Write your solution here\n  \n}`,
      python: `def trap(height):\n    \"\"\"\n    :type height: List[int]\n    :rtype: int\n    \"\"\"\n    # Write your solution here\n    pass`,
      typescript: `function trap(height: number[]): number {\n  // Write your solution here\n  \n}`
    },
    testCasesData: [
      { input: JSON.stringify({ height: [0,1,0,2,1,0,1,3,2,1,2,1] }), expectedOutput: "6", isHidden: false, orderIndex: 0 },
      { input: JSON.stringify({ height: [4,2,0,3,2,5] }), expectedOutput: "9", isHidden: false, orderIndex: 1 },
      { input: JSON.stringify({ height: [1,0,1] }), expectedOutput: "1", isHidden: true, orderIndex: 2 },
      { input: JSON.stringify({ height: [0,0,0] }), expectedOutput: "0", isHidden: true, orderIndex: 3 },
    ]
  },
  {
    title: "Median of Two Sorted Arrays",
    slug: "median-of-two-sorted-arrays",
    difficulty: "Hard",
    description: `Given two sorted arrays \`nums1\` and \`nums2\` of size \`m\` and \`n\` respectively, return **the median** of the two sorted arrays.\n\nThe overall run time complexity should be O(log (m+n)).`,
    examples: `**Example 1:**\n\`\`\`\nInput: nums1 = [1,3], nums2 = [2]\nOutput: 2.0\nExplanation: merged = [1,2,3], median = 2.0\n\`\`\`\n\n**Example 2:**\n\`\`\`\nInput: nums1 = [1,2], nums2 = [3,4]\nOutput: 2.5\nExplanation: merged = [1,2,3,4], median = (2 + 3) / 2 = 2.5\n\`\`\``,
    constraints: `- nums1.length == m\n- nums2.length == n\n- 0 <= m <= 1000\n- 0 <= n <= 1000\n- 1 <= m + n <= 2000\n- -10^6 <= nums1[i], nums2[i] <= 10^6`,
    hints: ["Binary search on the shorter array.", "Find a partition where left elements are all less than right elements."],
    tags: ["Array", "Binary Search", "Divide and Conquer"],
    starterCode: {
      javascript: `/**\n * @param {number[]} nums1\n * @param {number[]} nums2\n * @return {number}\n */\nfunction findMedianSortedArrays(nums1, nums2) {\n  // Write your solution here\n  \n}`,
      python: `def findMedianSortedArrays(nums1, nums2):\n    \"\"\"\n    :type nums1: List[int]\n    :type nums2: List[int]\n    :rtype: float\n    \"\"\"\n    # Write your solution here\n    pass`,
      typescript: `function findMedianSortedArrays(nums1: number[], nums2: number[]): number {\n  // Write your solution here\n  \n}`
    },
    testCasesData: [
      { input: JSON.stringify({ nums1: [1,3], nums2: [2] }), expectedOutput: "2", isHidden: false, orderIndex: 0 },
      { input: JSON.stringify({ nums1: [1,2], nums2: [3,4] }), expectedOutput: "2.5", isHidden: false, orderIndex: 1 },
      { input: JSON.stringify({ nums1: [], nums2: [1] }), expectedOutput: "1", isHidden: true, orderIndex: 2 },
      { input: JSON.stringify({ nums1: [2], nums2: [] }), expectedOutput: "2", isHidden: true, orderIndex: 3 },
    ]
  },
  {
    title: "Longest Palindromic Substring",
    slug: "longest-palindromic-substring",
    difficulty: "Medium",
    description: `Given a string \`s\`, return the **longest palindromic substring** in \`s\`.`,
    examples: `**Example 1:**\n\`\`\`\nInput: s = "babad"\nOutput: "bab"\nExplanation: "aba" is also a valid answer.\n\`\`\`\n\n**Example 2:**\n\`\`\`\nInput: s = "cbbd"\nOutput: "bb"\n\`\`\``,
    constraints: `- 1 <= s.length <= 1000\n- s consist of only digits and English letters.`,
    hints: ["Expand around center for each character.", "Consider both odd and even length palindromes."],
    tags: ["String", "Dynamic Programming"],
    starterCode: {
      javascript: `/**\n * @param {string} s\n * @return {string}\n */\nfunction longestPalindrome(s) {\n  // Write your solution here\n  \n}`,
      python: `def longestPalindrome(s):\n    \"\"\"\n    :type s: str\n    :rtype: str\n    \"\"\"\n    # Write your solution here\n    pass`,
      typescript: `function longestPalindrome(s: string): string {\n  // Write your solution here\n  \n}`
    },
    testCasesData: [
      { input: JSON.stringify({ s: "babad" }), expectedOutput: "bab", isHidden: false, orderIndex: 0 },
      { input: JSON.stringify({ s: "cbbd" }), expectedOutput: "bb", isHidden: false, orderIndex: 1 },
      { input: JSON.stringify({ s: "a" }), expectedOutput: "a", isHidden: true, orderIndex: 2 },
      { input: JSON.stringify({ s: "racecar" }), expectedOutput: "racecar", isHidden: true, orderIndex: 3 },
    ]
  },
];

export async function seed() {
  const existing = await db.select().from(problems);
  if (existing.length > 0) {
    console.log("Database already seeded");
    return;
  }

  for (const p of seedProblems) {
    const { testCasesData, ...problemData } = p;
    const [inserted] = await db.insert(problems).values(problemData).returning();
    
    for (const tc of testCasesData) {
      await db.insert(testCases).values({
        problemId: inserted.id,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        isHidden: tc.isHidden,
        orderIndex: tc.orderIndex,
      });
    }
  }

  console.log(`Seeded ${seedProblems.length} problems with test cases`);
}
