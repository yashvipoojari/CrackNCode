const problems = [
  {
    "problemNumber": 1,
    "id": "two-sum",
    "title": "Two Sum",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "Given an array of integers nums and an integer target, return the indices of two numbers whose sum equals the target. Exactly one valid answer exists.",
    "examples": [
      {
        "input": "nums = [2,7,11,15], target = 9",
        "output": "[0,1]",
        "explanation": "nums[0] + nums[1] = 9."
      },
      {
        "input": "nums = [3,2,4], target = 6",
        "output": "[1,2]",
        "explanation": "nums[1] + nums[2] = 6."
      }
    ],
    "constraints": [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "Exactly one valid answer exists."
    ],
    "starterCode": {
      "python": "class Solution:\n    def twoSum(self, nums, target):\n        # Write your solution here\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your solution here\n        return new int[]{};\n    }\n}\n",
      "cpp": "#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Write your solution here\n        return {};\n    }\n};\n",
      "javascript": "var twoSum = function(nums, target) {\n    // Write your solution here\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "2 7 11 15\n9",
        "expectedOutput": "[0, 1]"
      },
      {
        "input": "3 2 4\n6",
        "expectedOutput": "[1, 2]"
      },
      {
        "input": "3 3\n6",
        "expectedOutput": "[0, 1]"
      }
    ]
  },
  {
    "problemNumber": 2,
    "id": "reverse-string",
    "title": "Reverse a String",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Given a string, return the string with its characters in reverse order.",
    "examples": [
      {
        "input": "s = \"hello\"",
        "output": "\"olleh\""
      },
      {
        "input": "s = \"interview\"",
        "output": "\"weivretni\""
      }
    ],
    "constraints": [
      "1 <= s.length <= 10^5",
      "The string contains printable characters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def reverseString(self, s):\n        # Write your solution here\n        pass\n",
      "java": "class Solution {\n    public String reverseString(String s) {\n        // Write your solution here\n        return \"\";\n    }\n}\n",
      "cpp": "#include <string>\nusing namespace std;\n\nclass Solution {\npublic:\n    string reverseString(string s) {\n        // Write your solution here\n        return \"\";\n    }\n};\n",
      "javascript": "var reverseString = function(s) {\n    // Write your solution here\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "hello",
        "expectedOutput": "olleh"
      },
      {
        "input": "interview",
        "expectedOutput": "weivretni"
      },
      {
        "input": "a",
        "expectedOutput": "a"
      }
    ]
  },
  {
    "problemNumber": 3,
    "id": "valid-palindrome",
    "title": "Valid Palindrome",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Given a string, determine whether it reads the same forward and backward. Ignore letter case and non-alphanumeric characters.",
    "examples": [
      {
        "input": "\"A man, a plan, a canal: Panama\"",
        "output": "true"
      },
      {
        "input": "\"race a car\"",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= s.length <= 2 * 10^5",
      "The string contains printable ASCII characters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def isPalindrome(self, s):\n        # Write your solution here\n        pass\n",
      "java": "class Solution {\n    public boolean isPalindrome(String s) {\n        // Write your solution here\n        return false;\n    }\n}\n",
      "cpp": "#include <string>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isPalindrome(string s) {\n        // Write your solution here\n        return false;\n    }\n};\n",
      "javascript": "var isPalindrome = function(s) {\n    // Write your solution here\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "A man, a plan, a canal: Panama",
        "expectedOutput": "true"
      },
      {
        "input": "race a car",
        "expectedOutput": "false"
      },
      {
        "input": " ",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "problemNumber": 4,
    "id": "contains-duplicate",
    "title": "Contains Duplicate",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "Given an integer array, determine whether any value appears at least twice.",
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "true"
      },
      {
        "input": "nums = [1,2,3,4]",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9"
    ],
    "starterCode": {
      "python": "class Solution:\n    def containsDuplicate(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean containsDuplicate(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool containsDuplicate(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var containsDuplicate = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 1",
        "expectedOutput": "true"
      },
      {
        "input": "1 2 3 4",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 5,
    "id": "maximum-subarray",
    "title": "Maximum Subarray",
    "difficulty": "Medium",
    "topic": "Arrays",
    "description": "Given an integer array, find the contiguous subarray with the largest possible sum and return that sum.",
    "examples": [
      {
        "input": "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        "output": "6",
        "explanation": "The subarray [4,-1,2,1] has sum 6."
      },
      {
        "input": "nums = [1]",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxSubArray(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxSubArray(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxSubArray = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "-2 1 -3 4 -1 2 1 -5 4",
        "expectedOutput": "6"
      },
      {
        "input": "1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 6,
    "id": "best-time-buy-sell-stock",
    "title": "Best Time to Buy and Sell Stock",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "Given daily stock prices, choose one day to buy and a later day to sell to maximise your profit. Return the maximum profit. Return zero if no profit is possible.",
    "examples": [
      {
        "input": "prices = [7,1,5,3,6,4]",
        "output": "5"
      },
      {
        "input": "prices = [7,6,4,3,1]",
        "output": "0"
      }
    ],
    "constraints": [
      "1 <= prices.length <= 10^5",
      "0 <= prices[i] <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxProfit(self, prices):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxProfit(int[] prices) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxProfit = function(prices) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "7 1 5 3 6 4",
        "expectedOutput": "5"
      },
      {
        "input": "7 6 4 3 1",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 7,
    "id": "move-zeroes",
    "title": "Move Zeroes",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "Move all zeroes in an array to the end while maintaining the relative order of non-zero elements.",
    "examples": [
      {
        "input": "nums = [0,1,0,3,12]",
        "output": "[1,3,12,0,0]"
      },
      {
        "input": "nums = [0]",
        "output": "[0]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "The relative order of non-zero elements must be preserved."
    ],
    "starterCode": {
      "python": "class Solution:\n    def moveZeroes(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] moveZeroes(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> moveZeroes(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var moveZeroes = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "0 1 0 3 12",
        "expectedOutput": "[1, 3, 12, 0, 0]"
      },
      {
        "input": "0",
        "expectedOutput": "[0]"
      }
    ]
  },
  {
    "problemNumber": 8,
    "id": "majority-element",
    "title": "Majority Element",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "Given an array of size n, find the element that appears more than floor(n/2) times. A majority element is guaranteed to exist.",
    "examples": [
      {
        "input": "nums = [3,2,3]",
        "output": "3"
      },
      {
        "input": "nums = [2,2,1,1,1,2,2]",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 5 * 10^4",
      "A majority element always exists."
    ],
    "starterCode": {
      "python": "class Solution:\n    def majorityElement(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int majorityElement(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int majorityElement(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var majorityElement = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 2 3",
        "expectedOutput": "3"
      },
      {
        "input": "2 2 1 1 1 2 2",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 9,
    "id": "remove-duplicates-sorted",
    "title": "Remove Duplicates from Sorted Array",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "Given a sorted array, remove duplicate values in-place and return the number of unique elements.",
    "examples": [
      {
        "input": "nums = [1,1,2]",
        "output": "2"
      },
      {
        "input": "nums = [0,0,1,1,1,2,2,3,3,4]",
        "output": "5"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 3 * 10^4",
      "The array is sorted in non-decreasing order."
    ],
    "starterCode": {
      "python": "class Solution:\n    def removeDuplicates(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int removeDuplicates(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int removeDuplicates(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var removeDuplicates = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 1 2",
        "expectedOutput": "2"
      },
      {
        "input": "0 0 1 1 1 2 2 3 3 4",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "problemNumber": 10,
    "id": "product-except-self",
    "title": "Product of Array Except Self",
    "difficulty": "Medium",
    "topic": "Arrays",
    "description": "Return an array where each element is the product of all input elements except the element at that index. Do not use division.",
    "examples": [
      {
        "input": "nums = [1,2,3,4]",
        "output": "[24,12,8,6]"
      },
      {
        "input": "nums = [-1,1,0,-3,3]",
        "output": "[0,0,9,0,0]"
      }
    ],
    "constraints": [
      "2 <= nums.length <= 10^5",
      "The product of any prefix or suffix fits in a 32-bit integer."
    ],
    "starterCode": {
      "python": "class Solution:\n    def productExceptSelf(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] productExceptSelf(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> productExceptSelf(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var productExceptSelf = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4",
        "expectedOutput": "[24, 12, 8, 6]"
      },
      {
        "input": "-1 1 0 -3 3",
        "expectedOutput": "[0, 0, 9, 0, 0]"
      }
    ]
  },
  {
    "problemNumber": 11,
    "id": "merge-sorted-array",
    "title": "Merge Sorted Array",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "Given two sorted arrays, merge the second into the first so that the resulting array is sorted.",
    "examples": [
      {
        "input": "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3",
        "output": "[1,2,2,3,5,6]"
      },
      {
        "input": "nums1 = [1], m = 1, nums2 = [], n = 0",
        "output": "[1]"
      }
    ],
    "constraints": [
      "0 <= m,n <= 200",
      "Both input arrays are sorted in non-decreasing order."
    ],
    "starterCode": {
      "python": "class Solution:\n    def merge(self, nums1, m, nums2, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public void merge(int[] nums1, int m, int[] nums2, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n};\n",
      "javascript": "var merge = function(nums1, m, nums2, n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Modify the input in-place.\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 0 0 0\n3\n2 5 6\n3",
        "expectedOutput": "[1, 2, 2, 3, 5, 6]"
      },
      {
        "input": "1\n1\n\n0",
        "expectedOutput": "[1]"
      }
    ]
  },
  {
    "problemNumber": 12,
    "id": "rotate-array",
    "title": "Rotate Array",
    "difficulty": "Medium",
    "topic": "Arrays",
    "description": "Rotate an array to the right by k positions.",
    "examples": [
      {
        "input": "nums = [1,2,3,4,5,6,7], k = 3",
        "output": "[5,6,7,1,2,3,4]"
      },
      {
        "input": "nums = [-1,-100,3,99], k = 2",
        "output": "[3,99,-1,-100]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^5",
      "0 <= k <= 10^5"
    ],
    "starterCode": {
      "python": "class Solution:\n    def rotate(self, nums, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public void rotate(int[] nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void rotate(vector<int>& nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n};\n",
      "javascript": "var rotate = function(nums, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Modify the input in-place.\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4 5 6 7\n3",
        "expectedOutput": "[5, 6, 7, 1, 2, 3, 4]"
      },
      {
        "input": "-1 -100 3 99\n2",
        "expectedOutput": "[3, 99, -1, -100]"
      }
    ]
  },
  {
    "problemNumber": 13,
    "id": "intersection-arrays",
    "title": "Intersection of Two Arrays",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "Return the distinct elements that appear in both integer arrays.",
    "examples": [
      {
        "input": "nums1 = [1,2,2,1], nums2 = [2,2]",
        "output": "[2]"
      },
      {
        "input": "nums1 = [4,9,5], nums2 = [9,4,9,8,4]",
        "output": "[4,9]"
      }
    ],
    "constraints": [
      "1 <= nums1.length, nums2.length <= 1000",
      "Values are between 0 and 1000."
    ],
    "starterCode": {
      "python": "class Solution:\n    def intersection(self, nums1, nums2):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] intersection(int[] nums1, int[] nums2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> intersection(vector<int>& nums1, vector<int>& nums2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var intersection = function(nums1, nums2) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 2 1\n2 2",
        "expectedOutput": "[2]"
      },
      {
        "input": "4 9 5\n9 4 9 8 4",
        "expectedOutput": "[4, 9]"
      }
    ]
  },
  {
    "problemNumber": 14,
    "id": "missing-number",
    "title": "Missing Number",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "An array contains n distinct numbers from the range 0 to n. Find the one number that is missing.",
    "examples": [
      {
        "input": "nums = [3,0,1]",
        "output": "2"
      },
      {
        "input": "nums = [0,1]",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "All values are unique."
    ],
    "starterCode": {
      "python": "class Solution:\n    def missingNumber(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int missingNumber(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int missingNumber(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var missingNumber = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 0 1",
        "expectedOutput": "2"
      },
      {
        "input": "0 1",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 15,
    "id": "running-sum",
    "title": "Running Sum of Array",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "Return an array in which each position contains the sum of all elements from the beginning of the input array through that position.",
    "examples": [
      {
        "input": "nums = [1,2,3,4]",
        "output": "[1,3,6,10]"
      },
      {
        "input": "nums = [1,1,1,1,1]",
        "output": "[1,2,3,4,5]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 1000",
      "-10^6 <= nums[i] <= 10^6"
    ],
    "starterCode": {
      "python": "class Solution:\n    def runningSum(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] runningSum(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> runningSum(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var runningSum = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4",
        "expectedOutput": "[1, 3, 6, 10]"
      },
      {
        "input": "1 1 1 1 1",
        "expectedOutput": "[1, 2, 3, 4, 5]"
      }
    ]
  },
  {
    "problemNumber": 16,
    "id": "valid-anagram",
    "title": "Valid Anagram",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Given two strings, determine whether the second string is an anagram of the first.",
    "examples": [
      {
        "input": "s = \"anagram\", t = \"nagaram\"",
        "output": "true"
      },
      {
        "input": "s = \"rat\", t = \"car\"",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= s.length, t.length <= 5 * 10^4",
      "Strings contain lowercase English letters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def isAnagram(self, s, t):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isAnagram(String s, String t) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isAnagram = function(s, t) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "anagram\nnagaram",
        "expectedOutput": "true"
      },
      {
        "input": "rat\ncar",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 17,
    "id": "first-unique-character",
    "title": "First Unique Character",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Return the index of the first character that appears exactly once in a string. Return -1 if no such character exists.",
    "examples": [
      {
        "input": "s = \"leetcode\"",
        "output": "0"
      },
      {
        "input": "s = \"loveleetcode\"",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= s.length <= 10^5",
      "The string contains lowercase English letters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def firstUniqChar(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int firstUniqChar(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int firstUniqChar(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var firstUniqChar = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "leetcode",
        "expectedOutput": "0"
      },
      {
        "input": "loveleetcode",
        "expectedOutput": "2"
      },
      {
        "input": "aabb",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 18,
    "id": "longest-common-prefix",
    "title": "Longest Common Prefix",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Find the longest prefix shared by every string in the given array. Return an empty string if there is no common prefix.",
    "examples": [
      {
        "input": "strs = [\"flower\",\"flow\",\"flight\"]",
        "output": "\"fl\""
      },
      {
        "input": "strs = [\"dog\",\"racecar\",\"car\"]",
        "output": "\"\""
      }
    ],
    "constraints": [
      "1 <= strs.length <= 200",
      "0 <= strs[i].length <= 200"
    ],
    "starterCode": {
      "python": "class Solution:\n    def longestCommonPrefix(self, strs):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String longestCommonPrefix(String[] strs) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string longestCommonPrefix(vector<string>& strs) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var longestCommonPrefix = function(strs) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "flower\nflow\nflight",
        "expectedOutput": "fl"
      },
      {
        "input": "dog\nracecar\ncar",
        "expectedOutput": ""
      }
    ]
  },
  {
    "problemNumber": 19,
    "id": "valid-parentheses",
    "title": "Valid Parentheses",
    "difficulty": "Easy",
    "topic": "Stacks & Queues",
    "description": "Given a string containing parentheses and brackets, determine whether every opening bracket is closed by the correct type of bracket in the correct order.",
    "examples": [
      {
        "input": "s = \"()\"",
        "output": "true"
      },
      {
        "input": "s = \"([)]\"",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= s.length <= 10^4",
      "s contains only bracket characters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def isValid(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isValid(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isValid(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isValid = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "()",
        "expectedOutput": "true"
      },
      {
        "input": "([)]",
        "expectedOutput": "false"
      },
      {
        "input": "{[]}",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "problemNumber": 20,
    "id": "binary-search",
    "title": "Binary Search",
    "difficulty": "Easy",
    "topic": "Binary Search",
    "description": "Given a sorted array and a target value, return the index of the target. Return -1 if the target is not present.",
    "examples": [
      {
        "input": "nums = [-1,0,3,5,9,12], target = 9",
        "output": "4"
      },
      {
        "input": "nums = [-1,0,3,5,9,12], target = 2",
        "output": "-1"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "The array is sorted in ascending order."
    ],
    "starterCode": {
      "python": "class Solution:\n    def search(self, nums, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int search(int[] nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var search = function(nums, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "-1 0 3 5 9 12\n9",
        "expectedOutput": "4"
      },
      {
        "input": "-1 0 3 5 9 12\n2",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 21,
    "id": "sqrtx",
    "title": "Sqrt(x)",
    "difficulty": "Easy",
    "topic": "Binary Search",
    "description": "Given a non-negative integer x, return the integer square root of x, rounded down to the nearest integer.",
    "examples": [
      {
        "input": "x = 4",
        "output": "2"
      },
      {
        "input": "x = 8",
        "output": "2"
      }
    ],
    "constraints": [
      "0 <= x <= 2^31 - 1"
    ],
    "starterCode": {
      "python": "class Solution:\n    def mySqrt(self, x):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int mySqrt(int x) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int mySqrt(int x) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var mySqrt = function(x) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "4",
        "expectedOutput": "2"
      },
      {
        "input": "8",
        "expectedOutput": "2"
      },
      {
        "input": "0",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 22,
    "id": "climbing-stairs",
    "title": "Climbing Stairs",
    "difficulty": "Easy",
    "topic": "Dynamic Programming",
    "description": "You are climbing a staircase with n steps. Each time you can climb one or two steps. Return the number of distinct ways to reach the top.",
    "examples": [
      {
        "input": "n = 2",
        "output": "2"
      },
      {
        "input": "n = 3",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= n <= 45"
    ],
    "starterCode": {
      "python": "class Solution:\n    def climbStairs(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int climbStairs(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int climbStairs(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var climbStairs = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2",
        "expectedOutput": "2"
      },
      {
        "input": "3",
        "expectedOutput": "3"
      },
      {
        "input": "5",
        "expectedOutput": "8"
      }
    ]
  },
  {
    "problemNumber": 23,
    "id": "fibonacci-number",
    "title": "Fibonacci Number",
    "difficulty": "Easy",
    "topic": "Dynamic Programming",
    "description": "Given n, return the nth Fibonacci number. The sequence begins with F(0) = 0 and F(1) = 1.",
    "examples": [
      {
        "input": "n = 2",
        "output": "1"
      },
      {
        "input": "n = 4",
        "output": "3"
      }
    ],
    "constraints": [
      "0 <= n <= 30"
    ],
    "starterCode": {
      "python": "class Solution:\n    def fib(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int fib(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int fib(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var fib = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2",
        "expectedOutput": "1"
      },
      {
        "input": "4",
        "expectedOutput": "3"
      },
      {
        "input": "10",
        "expectedOutput": "55"
      }
    ]
  },
  {
    "problemNumber": 24,
    "id": "single-number",
    "title": "Single Number",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "Every element in an integer array appears twice except for one element. Find the element that appears only once.",
    "examples": [
      {
        "input": "nums = [2,2,1]",
        "output": "1"
      },
      {
        "input": "nums = [4,1,2,1,2]",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 3 * 10^4",
      "Every element appears twice except one."
    ],
    "starterCode": {
      "python": "class Solution:\n    def singleNumber(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int singleNumber(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var singleNumber = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 2 1",
        "expectedOutput": "1"
      },
      {
        "input": "4 1 2 1 2",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 25,
    "id": "plus-one",
    "title": "Plus One",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "An integer is represented by an array of digits in order from most significant to least significant. Add one to the represented integer and return the resulting digit array.",
    "examples": [
      {
        "input": "digits = [1,2,3]",
        "output": "[1,2,4]"
      },
      {
        "input": "digits = [9,9]",
        "output": "[1,0,0]"
      }
    ],
    "constraints": [
      "1 <= digits.length <= 100",
      "Each digit is between 0 and 9."
    ],
    "starterCode": {
      "python": "class Solution:\n    def plusOne(self, digits):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] plusOne(int[] digits) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> plusOne(vector<int>& digits) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var plusOne = function(digits) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3",
        "expectedOutput": "[1, 2, 4]"
      },
      {
        "input": "9 9",
        "expectedOutput": "[1, 0, 0]"
      }
    ]
  },
  {
    "problemNumber": 26,
    "id": "two-sum-ii",
    "title": "Two Sum II - Input Array Is Sorted",
    "difficulty": "Medium",
    "topic": "Two Pointers",
    "description": "Given a sorted array of integers and a target, return the 1-based indices of two numbers whose sum equals the target. Use constant extra space.",
    "examples": [
      {
        "input": "numbers = [2,7,11,15], target = 9",
        "output": "[1,2]"
      },
      {
        "input": "numbers = [2,3,4], target = 6",
        "output": "[1,3]"
      }
    ],
    "constraints": [
      "2 <= numbers.length <= 3 * 10^4",
      "The array is sorted in non-decreasing order.",
      "Exactly one solution exists."
    ],
    "starterCode": {
      "python": "class Solution:\n    def twoSum(self, numbers, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] twoSum(int[] numbers, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& numbers, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var twoSum = function(numbers, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "2 7 11 15\n9",
        "expectedOutput": "[1, 2]"
      },
      {
        "input": "2 3 4\n6",
        "expectedOutput": "[1, 3]"
      }
    ]
  },
  {
    "problemNumber": 27,
    "id": "three-sum",
    "title": "3Sum",
    "difficulty": "Medium",
    "topic": "Two Pointers",
    "description": "Given an integer array, return all unique triplets whose sum is zero. The result must not contain duplicate triplets.",
    "examples": [
      {
        "input": "nums = [-1,0,1,2,-1,-4]",
        "output": "[[-1,-1,2],[-1,0,1]]"
      },
      {
        "input": "nums = [0,1,1]",
        "output": "[]"
      }
    ],
    "constraints": [
      "3 <= nums.length <= 3000",
      "-10^5 <= nums[i] <= 10^5"
    ],
    "starterCode": {
      "python": "class Solution:\n    def threeSum(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var threeSum = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "-1 0 1 2 -1 -4",
        "expectedOutput": "[[-1, -1, 2], [-1, 0, 1]]"
      },
      {
        "input": "0 1 1",
        "expectedOutput": "[]"
      }
    ]
  },
  {
    "problemNumber": 28,
    "id": "container-most-water",
    "title": "Container With Most Water",
    "difficulty": "Medium",
    "topic": "Two Pointers",
    "description": "Given an array of heights, choose two vertical lines that together with the x-axis form a container holding the maximum amount of water.",
    "examples": [
      {
        "input": "height = [1,8,6,2,5,4,8,3,7]",
        "output": "49"
      },
      {
        "input": "height = [1,1]",
        "output": "1"
      }
    ],
    "constraints": [
      "2 <= height.length <= 10^5",
      "0 <= height[i] <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxArea(self, height):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxArea(int[] height) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxArea(vector<int>& height) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxArea = function(height) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 8 6 2 5 4 8 3 7",
        "expectedOutput": "49"
      },
      {
        "input": "1 1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 29,
    "id": "remove-element",
    "title": "Remove Element",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "Remove all occurrences of a given value from an array in-place and return the number of remaining elements.",
    "examples": [
      {
        "input": "nums = [3,2,2,3], val = 3",
        "output": "2"
      },
      {
        "input": "nums = [0,1,2,2,3,0,4,2], val = 2",
        "output": "5"
      }
    ],
    "constraints": [
      "0 <= nums.length <= 100",
      "0 <= nums[i] <= 50"
    ],
    "starterCode": {
      "python": "class Solution:\n    def removeElement(self, nums, val):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int removeElement(int[] nums, int val) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int removeElement(vector<int>& nums, int val) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var removeElement = function(nums, val) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 2 2 3\n3",
        "expectedOutput": "2"
      },
      {
        "input": "0 1 2 2 3 0 4 2\n2",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "problemNumber": 30,
    "id": "sort-colors",
    "title": "Sort Colors",
    "difficulty": "Medium",
    "topic": "Arrays",
    "description": "Given an array containing only 0, 1 and 2, sort it in-place so that equal values are grouped together in ascending order.",
    "examples": [
      {
        "input": "nums = [2,0,2,1,1,0]",
        "output": "[0,0,1,1,2,2]"
      },
      {
        "input": "nums = [2,0,1]",
        "output": "[0,1,2]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 300",
      "nums[i] is 0, 1 or 2."
    ],
    "starterCode": {
      "python": "class Solution:\n    def sortColors(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public void sortColors(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n};\n",
      "javascript": "var sortColors = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Modify the input in-place.\n};\n"
    },
    "testCases": [
      {
        "input": "2 0 2 1 1 0",
        "expectedOutput": "[0, 0, 1, 1, 2, 2]"
      },
      {
        "input": "2 0 1",
        "expectedOutput": "[0, 1, 2]"
      }
    ]
  },
  {
    "problemNumber": 31,
    "id": "subarray-sum-equals-k",
    "title": "Subarray Sum Equals K",
    "difficulty": "Medium",
    "topic": "Arrays",
    "description": "Given an integer array and an integer k, return the total number of continuous subarrays whose sum equals k.",
    "examples": [
      {
        "input": "nums = [1,1,1], k = 2",
        "output": "2"
      },
      {
        "input": "nums = [1,2,3], k = 3",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 2 * 10^4",
      "-1000 <= nums[i] <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def subarraySum(self, nums, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int subarraySum(int[] nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int subarraySum(vector<int>& nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var subarraySum = function(nums, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 1 1\n2",
        "expectedOutput": "2"
      },
      {
        "input": "1 2 3\n3",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 32,
    "id": "longest-consecutive-sequence",
    "title": "Longest Consecutive Sequence",
    "difficulty": "Medium",
    "topic": "Arrays",
    "description": "Given an unsorted integer array, return the length of the longest sequence of consecutive values. Your solution should run in O(n) time.",
    "examples": [
      {
        "input": "nums = [100,4,200,1,3,2]",
        "output": "4"
      },
      {
        "input": "nums = [0,3,7,2,5,8,4,6,0,1]",
        "output": "9"
      }
    ],
    "constraints": [
      "0 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9"
    ],
    "starterCode": {
      "python": "class Solution:\n    def longestConsecutive(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int longestConsecutive(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int longestConsecutive(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var longestConsecutive = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "100 4 200 1 3 2",
        "expectedOutput": "4"
      },
      {
        "input": "0 3 7 2 5 8 4 6 0 1",
        "expectedOutput": "9"
      }
    ]
  },
  {
    "problemNumber": 33,
    "id": "find-pivot-index",
    "title": "Find Pivot Index",
    "difficulty": "Easy",
    "topic": "Arrays",
    "description": "Find an index where the sum of all numbers strictly to its left equals the sum of all numbers strictly to its right. Return -1 if no such index exists.",
    "examples": [
      {
        "input": "nums = [1,7,3,6,5,6]",
        "output": "3"
      },
      {
        "input": "nums = [1,2,3]",
        "output": "-1"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-1000 <= nums[i] <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def pivotIndex(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int pivotIndex(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int pivotIndex(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var pivotIndex = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 7 3 6 5 6",
        "expectedOutput": "3"
      },
      {
        "input": "1 2 3",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 34,
    "id": "find-duplicate-number",
    "title": "Find the Duplicate Number",
    "difficulty": "Medium",
    "topic": "Arrays",
    "description": "An array contains n + 1 integers where every integer is between 1 and n. Find the repeated number without modifying the array and using constant extra space.",
    "examples": [
      {
        "input": "nums = [1,3,4,2,2]",
        "output": "2"
      },
      {
        "input": "nums = [3,1,3,4,2]",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= n <= 10^5",
      "Only one number is repeated, but it may appear more than twice."
    ],
    "starterCode": {
      "python": "class Solution:\n    def findDuplicate(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int findDuplicate(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findDuplicate(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var findDuplicate = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 3 4 2 2",
        "expectedOutput": "2"
      },
      {
        "input": "3 1 3 4 2",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "problemNumber": 35,
    "id": "maximum-product-subarray",
    "title": "Maximum Product Subarray",
    "difficulty": "Medium",
    "topic": "Arrays",
    "description": "Given an integer array, find a contiguous non-empty subarray that has the largest product and return that product.",
    "examples": [
      {
        "input": "nums = [2,3,-2,4]",
        "output": "6"
      },
      {
        "input": "nums = [-2,0,-1]",
        "output": "0"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 2 * 10^4",
      "-10 <= nums[i] <= 10"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxProduct(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxProduct(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxProduct(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxProduct = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 3 -2 4",
        "expectedOutput": "6"
      },
      {
        "input": "-2 0 -1",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 36,
    "id": "length-of-last-word",
    "title": "Length of Last Word",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Given a string containing words and spaces, return the length of its last word.",
    "examples": [
      {
        "input": "s = \"Hello World\"",
        "output": "5"
      },
      {
        "input": "s = \" fly me to the moon \"",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= s.length <= 10^4",
      "The string contains English letters and spaces."
    ],
    "starterCode": {
      "python": "class Solution:\n    def lengthOfLastWord(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int lengthOfLastWord(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int lengthOfLastWord(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var lengthOfLastWord = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "Hello World",
        "expectedOutput": "5"
      },
      {
        "input": "fly me to the moon",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 37,
    "id": "longest-substring-without-repeating",
    "title": "Longest Substring Without Repeating Characters",
    "difficulty": "Medium",
    "topic": "Sliding Window",
    "description": "Given a string, find the length of the longest substring that contains no repeated characters.",
    "examples": [
      {
        "input": "s = \"abcabcbb\"",
        "output": "3"
      },
      {
        "input": "s = \"bbbbb\"",
        "output": "1"
      }
    ],
    "constraints": [
      "0 <= s.length <= 5 * 10^4",
      "The string may contain letters, digits, symbols and spaces."
    ],
    "starterCode": {
      "python": "class Solution:\n    def lengthOfLongestSubstring(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int lengthOfLongestSubstring(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var lengthOfLongestSubstring = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "abcabcbb",
        "expectedOutput": "3"
      },
      {
        "input": "bbbbb",
        "expectedOutput": "1"
      },
      {
        "input": "pwwkew",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "problemNumber": 38,
    "id": "minimum-size-subarray-sum",
    "title": "Minimum Size Subarray Sum",
    "difficulty": "Medium",
    "topic": "Sliding Window",
    "description": "Given a positive integer target and an array of positive integers, return the minimum length of a contiguous subarray whose sum is at least target. Return zero if none exists.",
    "examples": [
      {
        "input": "target = 7, nums = [2,3,1,2,4,3]",
        "output": "2"
      },
      {
        "input": "target = 4, nums = [1,4,4]",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= target <= 10^9",
      "1 <= nums.length <= 10^5",
      "1 <= nums[i] <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minSubArrayLen(self, target, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minSubArrayLen(int target, int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minSubArrayLen(int target, vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minSubArrayLen = function(target, nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "7\n2 3 1 2 4 3",
        "expectedOutput": "2"
      },
      {
        "input": "4\n1 4 4",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 39,
    "id": "permutation-in-string",
    "title": "Permutation in String",
    "difficulty": "Medium",
    "topic": "Sliding Window",
    "description": "Given two strings s1 and s2, determine whether s2 contains a substring that is a permutation of s1.",
    "examples": [
      {
        "input": "s1 = \"ab\", s2 = \"eidbaooo\"",
        "output": "true"
      },
      {
        "input": "s1 = \"ab\", s2 = \"eidboaoo\"",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= s1.length, s2.length <= 10^4",
      "Both strings contain lowercase English letters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def checkInclusion(self, s1, s2):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean checkInclusion(String s1, String s2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool checkInclusion(string s1, string s2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var checkInclusion = function(s1, s2) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "ab\neidbaooo",
        "expectedOutput": "true"
      },
      {
        "input": "ab\neidboaoo",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 40,
    "id": "find-all-anagrams",
    "title": "Find All Anagrams in a String",
    "difficulty": "Medium",
    "topic": "Sliding Window",
    "description": "Given strings s and p, return the starting indices of all substrings of s that are anagrams of p.",
    "examples": [
      {
        "input": "s = \"cbaebabacd\", p = \"abc\"",
        "output": "[0,6]"
      },
      {
        "input": "s = \"abab\", p = \"ab\"",
        "output": "[0,1,2]"
      }
    ],
    "constraints": [
      "1 <= s.length, p.length <= 3 * 10^4",
      "Both strings contain lowercase English letters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def findAnagrams(self, s, p):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> findAnagrams(String s, String p) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> findAnagrams(string s, string p) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var findAnagrams = function(s, p) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "cbaebabacd\nabc",
        "expectedOutput": "[0, 6]"
      },
      {
        "input": "abab\nab",
        "expectedOutput": "[0, 1, 2]"
      }
    ]
  },
  {
    "problemNumber": 41,
    "id": "character-replacement",
    "title": "Longest Repeating Character Replacement",
    "difficulty": "Medium",
    "topic": "Sliding Window",
    "description": "Given a string containing uppercase English letters and an integer k, find the length of the longest substring that can be made of one repeated character by replacing at most k characters.",
    "examples": [
      {
        "input": "s = \"ABAB\", k = 2",
        "output": "4"
      },
      {
        "input": "s = \"AABABBA\", k = 1",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= s.length <= 10^5",
      "0 <= k <= s.length"
    ],
    "starterCode": {
      "python": "class Solution:\n    def characterReplacement(self, s, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int characterReplacement(String s, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int characterReplacement(string s, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var characterReplacement = function(s, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "ABAB\n2",
        "expectedOutput": "4"
      },
      {
        "input": "AABABBA\n1",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 42,
    "id": "search-insert-position",
    "title": "Search Insert Position",
    "difficulty": "Easy",
    "topic": "Binary Search",
    "description": "Given a sorted array and a target, return the index if the target exists. Otherwise, return the index where it should be inserted to maintain sorted order.",
    "examples": [
      {
        "input": "nums = [1,3,5,6], target = 5",
        "output": "2"
      },
      {
        "input": "nums = [1,3,5,6], target = 2",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "The array is sorted in ascending order."
    ],
    "starterCode": {
      "python": "class Solution:\n    def searchInsert(self, nums, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int searchInsert(int[] nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int searchInsert(vector<int>& nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var searchInsert = function(nums, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 3 5 6\n5",
        "expectedOutput": "2"
      },
      {
        "input": "1 3 5 6\n2",
        "expectedOutput": "1"
      },
      {
        "input": "1 3 5 6\n7",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 43,
    "id": "find-first-last-position",
    "title": "Find First and Last Position of Element",
    "difficulty": "Medium",
    "topic": "Binary Search",
    "description": "Given a sorted array and a target, return the first and last positions of the target. Return [-1,-1] if the target is absent.",
    "examples": [
      {
        "input": "nums = [5,7,7,8,8,10], target = 8",
        "output": "[3,4]"
      },
      {
        "input": "nums = [5,7,7,8,8,10], target = 6",
        "output": "[-1,-1]"
      }
    ],
    "constraints": [
      "0 <= nums.length <= 10^5",
      "The array is sorted in non-decreasing order."
    ],
    "starterCode": {
      "python": "class Solution:\n    def searchRange(self, nums, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] searchRange(int[] nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> searchRange(vector<int>& nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var searchRange = function(nums, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "5 7 7 8 8 10\n8",
        "expectedOutput": "[3, 4]"
      },
      {
        "input": "5 7 7 8 8 10\n6",
        "expectedOutput": "[-1, -1]"
      }
    ]
  },
  {
    "problemNumber": 44,
    "id": "search-rotated-array",
    "title": "Search in Rotated Sorted Array",
    "difficulty": "Medium",
    "topic": "Binary Search",
    "description": "An ascending array has been rotated at an unknown pivot. Search for a target and return its index, or -1 if it is absent. Assume all values are distinct.",
    "examples": [
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 0",
        "output": "4"
      },
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 3",
        "output": "-1"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 5000",
      "All values are distinct."
    ],
    "starterCode": {
      "python": "class Solution:\n    def search(self, nums, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int search(int[] nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var search = function(nums, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "4 5 6 7 0 1 2\n0",
        "expectedOutput": "4"
      },
      {
        "input": "4 5 6 7 0 1 2\n3",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 45,
    "id": "find-minimum-rotated-array",
    "title": "Find Minimum in Rotated Sorted Array",
    "difficulty": "Medium",
    "topic": "Binary Search",
    "description": "A sorted array of unique elements has been rotated. Find and return its minimum element in O(log n) time.",
    "examples": [
      {
        "input": "nums = [3,4,5,1,2]",
        "output": "1"
      },
      {
        "input": "nums = [4,5,6,7,0,1,2]",
        "output": "0"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 5000",
      "All values are distinct."
    ],
    "starterCode": {
      "python": "class Solution:\n    def findMin(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int findMin(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findMin(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var findMin = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 4 5 1 2",
        "expectedOutput": "1"
      },
      {
        "input": "4 5 6 7 0 1 2",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 46,
    "id": "peak-element",
    "title": "Find Peak Element",
    "difficulty": "Medium",
    "topic": "Binary Search",
    "description": "A peak element is greater than its neighbours. Find and return the index of any peak element. Assume values outside the array are negative infinity.",
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "2"
      },
      {
        "input": "nums = [1,2,1,3,5,6,4]",
        "output": "1 or 5"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 1000",
      "Adjacent elements are not equal."
    ],
    "starterCode": {
      "python": "class Solution:\n    def findPeakElement(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int findPeakElement(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findPeakElement(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var findPeakElement = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 1",
        "expectedOutput": "2"
      },
      {
        "input": "1 2 1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 47,
    "id": "valid-perfect-square",
    "title": "Valid Perfect Square",
    "difficulty": "Easy",
    "topic": "Binary Search",
    "description": "Given a positive integer num, determine whether it is a perfect square without using built-in square-root functions.",
    "examples": [
      {
        "input": "num = 16",
        "output": "true"
      },
      {
        "input": "num = 14",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= num <= 2^31 - 1"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isPerfectSquare(self, num):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isPerfectSquare(int num) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isPerfectSquare(int num) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isPerfectSquare = function(num) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "16",
        "expectedOutput": "true"
      },
      {
        "input": "14",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 48,
    "id": "search-matrix",
    "title": "Search a 2D Matrix",
    "difficulty": "Medium",
    "topic": "Binary Search",
    "description": "Search for a target in a matrix where each row is sorted and the first integer of each row is greater than the last integer of the previous row.",
    "examples": [
      {
        "input": "matrix = [[1,3,5],[7,9,11]], target = 9",
        "output": "true"
      },
      {
        "input": "matrix = [[1,3,5],[7,9,11]], target = 6",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 100",
      "The matrix rows are sorted."
    ],
    "starterCode": {
      "python": "class Solution:\n    def searchMatrix(self, matrix, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean searchMatrix(int[][] matrix, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool searchMatrix(vector<vector<int>>& matrix, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var searchMatrix = function(matrix, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "1 3 5\n7 9 11\n9",
        "expectedOutput": "true"
      },
      {
        "input": "1 3 5\n7 9 11\n6",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 49,
    "id": "reverse-linked-list",
    "title": "Reverse Linked List",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "description": "Given the head of a singly linked list, reverse the list and return its new head.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5]",
        "output": "[5,4,3,2,1]"
      },
      {
        "input": "head = [1,2]",
        "output": "[2,1]"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 5000",
      "-5000 <= Node.val <= 5000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def reverseList(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode reverseList(ListNode head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var reverseList = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4 5",
        "expectedOutput": "[5, 4, 3, 2, 1]"
      },
      {
        "input": "1 2",
        "expectedOutput": "[2, 1]"
      }
    ]
  },
  {
    "problemNumber": 50,
    "id": "merge-two-sorted-lists",
    "title": "Merge Two Sorted Lists",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "description": "Given the heads of two sorted linked lists, merge them into one sorted linked list and return its head.",
    "examples": [
      {
        "input": "list1 = [1,2,4], list2 = [1,3,4]",
        "output": "[1,1,2,3,4,4]"
      },
      {
        "input": "list1 = [], list2 = []",
        "output": "[]"
      }
    ],
    "constraints": [
      "0 <= number of nodes in each list <= 50",
      "-100 <= Node.val <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def mergeTwoLists(self, list1, list2):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var mergeTwoLists = function(list1, list2) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 4\n1 3 4",
        "expectedOutput": "[1, 1, 2, 3, 4, 4]"
      },
      {
        "input": "\n",
        "expectedOutput": "[]"
      }
    ]
  },
  {
    "problemNumber": 51,
    "id": "linked-list-cycle",
    "title": "Linked List Cycle",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "description": "Given the head of a linked list, determine whether the list contains a cycle.",
    "examples": [
      {
        "input": "head = [3,2,0,-4], pos = 1",
        "output": "true"
      },
      {
        "input": "head = [1,2], pos = 0",
        "output": "true"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 10^4",
      "pos is -1 or a valid index."
    ],
    "starterCode": {
      "python": "class Solution:\n    def hasCycle(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean hasCycle(ListNode head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool hasCycle(ListNode* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var hasCycle = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "3 2 0 -4\n1",
        "expectedOutput": "true"
      },
      {
        "input": "1 2\n-1",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 52,
    "id": "middle-linked-list",
    "title": "Middle of the Linked List",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "description": "Given the head of a singly linked list, return the middle node. If there are two middle nodes, return the second one.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5]",
        "output": "[3,4,5]"
      },
      {
        "input": "head = [1,2,3,4,5,6]",
        "output": "[4,5,6]"
      }
    ],
    "constraints": [
      "1 <= number of nodes <= 100",
      "1 <= Node.val <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def middleNode(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode middleNode(ListNode head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* middleNode(ListNode* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var middleNode = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4 5",
        "expectedOutput": "[3, 4, 5]"
      },
      {
        "input": "1 2 3 4 5 6",
        "expectedOutput": "[4, 5, 6]"
      }
    ]
  },
  {
    "problemNumber": 53,
    "id": "remove-nth-node",
    "title": "Remove Nth Node From End of List",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "description": "Given the head of a linked list, remove the nth node from the end and return the updated head.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5], n = 2",
        "output": "[1,2,3,5]"
      },
      {
        "input": "head = [1], n = 1",
        "output": "[]"
      }
    ],
    "constraints": [
      "1 <= number of nodes <= 30",
      "1 <= n <= number of nodes"
    ],
    "starterCode": {
      "python": "class Solution:\n    def removeNthFromEnd(self, head, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode removeNthFromEnd(ListNode head, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* removeNthFromEnd(ListNode* head, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var removeNthFromEnd = function(head, n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4 5\n2",
        "expectedOutput": "[1, 2, 3, 5]"
      },
      {
        "input": "1\n1",
        "expectedOutput": "[]"
      }
    ]
  },
  {
    "problemNumber": 54,
    "id": "palindrome-linked-list",
    "title": "Palindrome Linked List",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "description": "Given the head of a singly linked list, determine whether its values form a palindrome.",
    "examples": [
      {
        "input": "head = [1,2,2,1]",
        "output": "true"
      },
      {
        "input": "head = [1,2]",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= number of nodes <= 10^5",
      "0 <= Node.val <= 9"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isPalindrome(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isPalindrome(ListNode head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isPalindrome(ListNode* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isPalindrome = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 2 1",
        "expectedOutput": "true"
      },
      {
        "input": "1 2",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 55,
    "id": "intersection-linked-lists",
    "title": "Intersection of Two Linked Lists",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "description": "Given the heads of two singly linked lists, return the node at which the two lists intersect. Return null if they do not intersect.",
    "examples": [
      {
        "input": "listA = [4,1,8,4,5], listB = [5,6,1,8,4,5]",
        "output": "8"
      },
      {
        "input": "listA = [2,6,4], listB = [1,5]",
        "output": "null"
      }
    ],
    "constraints": [
      "The two lists have no cycles.",
      "The lists may have different lengths."
    ],
    "starterCode": {
      "python": "class Solution:\n    def getIntersectionNode(self, headA, headB):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var getIntersectionNode = function(headA, headB) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "4 1 8 4 5\n5 6 1 8 4 5",
        "expectedOutput": "8"
      },
      {
        "input": "2 6 4\n1 5",
        "expectedOutput": "null"
      }
    ]
  },
  {
    "problemNumber": 56,
    "id": "add-two-numbers",
    "title": "Add Two Numbers",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "description": "Two non-empty linked lists represent non-negative integers in reverse digit order. Add the numbers and return the result as a linked list.",
    "examples": [
      {
        "input": "l1 = [2,4,3], l2 = [5,6,4]",
        "output": "[7,0,8]"
      },
      {
        "input": "l1 = [0], l2 = [0]",
        "output": "[0]"
      }
    ],
    "constraints": [
      "Each list contains at least one node.",
      "0 <= Node.val <= 9"
    ],
    "starterCode": {
      "python": "class Solution:\n    def addTwoNumbers(self, l1, l2):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var addTwoNumbers = function(l1, l2) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "2 4 3\n5 6 4",
        "expectedOutput": "[7, 0, 8]"
      },
      {
        "input": "0\n0",
        "expectedOutput": "[0]"
      }
    ]
  },
  {
    "problemNumber": 57,
    "id": "reorder-list",
    "title": "Reorder List",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "description": "Reorder a linked list from L0 → L1 → ... → Ln into L0 → Ln → L1 → Ln-1 and continue alternating.",
    "examples": [
      {
        "input": "head = [1,2,3,4]",
        "output": "[1,4,2,3]"
      },
      {
        "input": "head = [1,2,3,4,5]",
        "output": "[1,5,2,4,3]"
      }
    ],
    "constraints": [
      "1 <= number of nodes <= 5 * 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def reorderList(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public void reorderList(ListNode head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void reorderList(ListNode* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n};\n",
      "javascript": "var reorderList = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Modify the input in-place.\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4",
        "expectedOutput": "[1, 4, 2, 3]"
      },
      {
        "input": "1 2 3 4 5",
        "expectedOutput": "[1, 5, 2, 4, 3]"
      }
    ]
  },
  {
    "problemNumber": 58,
    "id": "swap-nodes-pairs",
    "title": "Swap Nodes in Pairs",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "description": "Given a linked list, swap every two adjacent nodes and return the modified list. Do not change the values inside nodes.",
    "examples": [
      {
        "input": "head = [1,2,3,4]",
        "output": "[2,1,4,3]"
      },
      {
        "input": "head = [1]",
        "output": "[1]"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 100",
      "0 <= Node.val <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def swapPairs(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode swapPairs(ListNode head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* swapPairs(ListNode* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var swapPairs = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4",
        "expectedOutput": "[2, 1, 4, 3]"
      },
      {
        "input": "1",
        "expectedOutput": "[1]"
      }
    ]
  },
  {
    "problemNumber": 59,
    "id": "remove-duplicates-list",
    "title": "Remove Duplicates from Sorted List",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "description": "Given the head of a sorted linked list, remove duplicate values so each value appears only once.",
    "examples": [
      {
        "input": "head = [1,1,2]",
        "output": "[1,2]"
      },
      {
        "input": "head = [1,1,2,3,3]",
        "output": "[1,2,3]"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 300",
      "-100 <= Node.val <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def deleteDuplicates(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode deleteDuplicates(ListNode head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* deleteDuplicates(ListNode* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var deleteDuplicates = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 1 2",
        "expectedOutput": "[1, 2]"
      },
      {
        "input": "1 1 2 3 3",
        "expectedOutput": "[1, 2, 3]"
      }
    ]
  },
  {
    "problemNumber": 60,
    "id": "reverse-linked-list-ii",
    "title": "Reverse Linked List II",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "description": "Given the head of a linked list and positions left and right, reverse the nodes from position left to position right.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5], left = 2, right = 4",
        "output": "[1,4,3,2,5]"
      },
      {
        "input": "head = [5], left = 1, right = 1",
        "output": "[5]"
      }
    ],
    "constraints": [
      "1 <= number of nodes <= 500",
      "1 <= left <= right <= number of nodes"
    ],
    "starterCode": {
      "python": "class Solution:\n    def reverseBetween(self, head, left, right):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode reverseBetween(ListNode head, int left, int right) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* reverseBetween(ListNode* head, int left, int right) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var reverseBetween = function(head, left, right) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4 5\n2 4",
        "expectedOutput": "[1, 4, 3, 2, 5]"
      },
      {
        "input": "5\n1 1",
        "expectedOutput": "[5]"
      }
    ]
  },
  {
    "problemNumber": 61,
    "id": "valid-palindrome-ii",
    "title": "Valid Palindrome II",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Given a string, determine whether it can become a palindrome after deleting at most one character.",
    "examples": [
      {
        "input": "s = \"aba\"",
        "output": "true"
      },
      {
        "input": "s = \"abca\"",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= s.length <= 10^5",
      "The string contains lowercase English letters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def validPalindrome(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean validPalindrome(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool validPalindrome(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var validPalindrome = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "aba",
        "expectedOutput": "true"
      },
      {
        "input": "abca",
        "expectedOutput": "true"
      },
      {
        "input": "abc",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 62,
    "id": "group-anagrams",
    "title": "Group Anagrams",
    "difficulty": "Medium",
    "topic": "Strings",
    "description": "Given an array of strings, group together strings that are anagrams of each other. The order of groups does not matter.",
    "examples": [
      {
        "input": "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
        "output": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]"
      },
      {
        "input": "strs = [\"\"]",
        "output": "[[\"\"]]"
      }
    ],
    "constraints": [
      "1 <= strs.length <= 10^4",
      "0 <= strs[i].length <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def groupAnagrams(self, strs):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<string>> groupAnagrams(vector<string>& strs) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var groupAnagrams = function(strs) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "eat tea tan ate nat bat",
        "expectedOutput": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]"
      },
      {
        "input": "\"\"",
        "expectedOutput": "[[\"\"]]"
      }
    ]
  },
  {
    "problemNumber": 63,
    "id": "longest-palindromic-substring",
    "title": "Longest Palindromic Substring",
    "difficulty": "Medium",
    "topic": "Strings",
    "description": "Given a string, return its longest palindromic substring. If multiple answers exist, any one of them is acceptable.",
    "examples": [
      {
        "input": "s = \"babad\"",
        "output": "\"bab\" or \"aba\""
      },
      {
        "input": "s = \"cbbd\"",
        "output": "\"bb\""
      }
    ],
    "constraints": [
      "1 <= s.length <= 1000",
      "s contains only digits and English letters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def longestPalindrome(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String longestPalindrome(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string longestPalindrome(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var longestPalindrome = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "babad",
        "expectedOutput": "bab"
      },
      {
        "input": "cbbd",
        "expectedOutput": "bb"
      }
    ]
  },
  {
    "problemNumber": 64,
    "id": "string-compression",
    "title": "String Compression",
    "difficulty": "Medium",
    "topic": "Strings",
    "description": "Compress an array of characters by replacing consecutive repeated characters with the character followed by its count. Return the new length.",
    "examples": [
      {
        "input": "chars = [\"a\",\"a\",\"b\",\"b\",\"c\",\"c\",\"c\"]",
        "output": "6"
      },
      {
        "input": "chars = [\"a\"]",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= chars.length <= 2000",
      "chars contains English letters, digits and symbols."
    ],
    "starterCode": {
      "python": "class Solution:\n    def compress(self, chars):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int compress(char[] chars) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int compress(vector<char>& chars) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var compress = function(chars) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "a a b b c c c",
        "expectedOutput": "6"
      },
      {
        "input": "a",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 65,
    "id": "zigzag-conversion",
    "title": "Zigzag Conversion",
    "difficulty": "Medium",
    "topic": "Strings",
    "description": "Write a string in a zigzag pattern across a given number of rows, then read the rows consecutively to form the converted string.",
    "examples": [
      {
        "input": "s = \"PAYPALISHIRING\", numRows = 3",
        "output": "\"PAHNAPLSIIGYIR\""
      },
      {
        "input": "s = \"PAYPALISHIRING\", numRows = 4",
        "output": "\"PINALSIGYAHRPI\""
      }
    ],
    "constraints": [
      "1 <= s.length <= 1000",
      "1 <= numRows <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def convert(self, s, numRows):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String convert(String s, int numRows) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string convert(string s, int numRows) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var convert = function(s, numRows) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "PAYPALISHIRING\n3",
        "expectedOutput": "PAHNAPLSIIGYIR"
      },
      {
        "input": "PAYPALISHIRING\n4",
        "expectedOutput": "PINALSIGYAHRPI"
      }
    ]
  },
  {
    "problemNumber": 66,
    "id": "count-and-say",
    "title": "Count and Say",
    "difficulty": "Medium",
    "topic": "Strings",
    "description": "Generate the nth term of the count-and-say sequence. Each term describes the consecutive digits of the previous term.",
    "examples": [
      {
        "input": "n = 1",
        "output": "\"1\""
      },
      {
        "input": "n = 4",
        "output": "\"1211\""
      }
    ],
    "constraints": [
      "1 <= n <= 30"
    ],
    "starterCode": {
      "python": "class Solution:\n    def countAndSay(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String countAndSay(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string countAndSay(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var countAndSay = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "1",
        "expectedOutput": "1"
      },
      {
        "input": "4",
        "expectedOutput": "1211"
      }
    ]
  },
  {
    "problemNumber": 67,
    "id": "roman-to-integer",
    "title": "Roman to Integer",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Convert a Roman numeral into its integer value. Roman numerals use the symbols I, V, X, L, C, D and M.",
    "examples": [
      {
        "input": "s = \"III\"",
        "output": "3"
      },
      {
        "input": "s = \"MCMXCIV\"",
        "output": "1994"
      }
    ],
    "constraints": [
      "1 <= s.length <= 15",
      "s contains valid Roman numeral characters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def romanToInt(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int romanToInt(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int romanToInt(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var romanToInt = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "III",
        "expectedOutput": "3"
      },
      {
        "input": "MCMXCIV",
        "expectedOutput": "1994"
      }
    ]
  },
  {
    "problemNumber": 68,
    "id": "integer-to-roman",
    "title": "Integer to Roman",
    "difficulty": "Medium",
    "topic": "Strings",
    "description": "Convert an integer into its Roman numeral representation.",
    "examples": [
      {
        "input": "num = 3",
        "output": "\"III\""
      },
      {
        "input": "num = 1994",
        "output": "\"MCMXCIV\""
      }
    ],
    "constraints": [
      "1 <= num <= 3999"
    ],
    "starterCode": {
      "python": "class Solution:\n    def intToRoman(self, num):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String intToRoman(int num) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string intToRoman(int num) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var intToRoman = function(num) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "3",
        "expectedOutput": "III"
      },
      {
        "input": "1994",
        "expectedOutput": "MCMXCIV"
      }
    ]
  },
  {
    "problemNumber": 69,
    "id": "implement-strstr",
    "title": "Find the Index of the First Occurrence",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Given two strings haystack and needle, return the index of the first occurrence of needle in haystack. Return -1 if needle is not found.",
    "examples": [
      {
        "input": "haystack = \"sadbutsad\", needle = \"sad\"",
        "output": "0"
      },
      {
        "input": "haystack = \"leetcode\", needle = \"leeto\"",
        "output": "-1"
      }
    ],
    "constraints": [
      "1 <= haystack.length, needle.length <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def strStr(self, haystack, needle):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int strStr(String haystack, String needle) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int strStr(string haystack, string needle) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var strStr = function(haystack, needle) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "sadbutsad\nsad",
        "expectedOutput": "0"
      },
      {
        "input": "leetcode\nleeto",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 70,
    "id": "is-subsequence",
    "title": "Is Subsequence",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Given strings s and t, determine whether s is a subsequence of t. Characters must appear in the same order, but not necessarily consecutively.",
    "examples": [
      {
        "input": "s = \"abc\", t = \"ahbgdc\"",
        "output": "true"
      },
      {
        "input": "s = \"axc\", t = \"ahbgdc\"",
        "output": "false"
      }
    ],
    "constraints": [
      "0 <= s.length <= 100",
      "0 <= t.length <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isSubsequence(self, s, t):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isSubsequence(String s, String t) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isSubsequence(string s, string t) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isSubsequence = function(s, t) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "abc\nahbgdc",
        "expectedOutput": "true"
      },
      {
        "input": "axc\nahbgdc",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 71,
    "id": "decode-string",
    "title": "Decode String",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "Decode an encoded string where a pattern k[encoded_string] means that the encoded string inside brackets is repeated k times.",
    "examples": [
      {
        "input": "s = \"3[a]2[bc]\"",
        "output": "\"aaabcbc\""
      },
      {
        "input": "s = \"3[a2[c]]\"",
        "output": "\"accaccacc\""
      }
    ],
    "constraints": [
      "1 <= s.length <= 30",
      "The input is always valid."
    ],
    "starterCode": {
      "python": "class Solution:\n    def decodeString(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String decodeString(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string decodeString(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var decodeString = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "3[a]2[bc]",
        "expectedOutput": "aaabcbc"
      },
      {
        "input": "3[a2[c]]",
        "expectedOutput": "accaccacc"
      }
    ]
  },
  {
    "problemNumber": 72,
    "id": "daily-temperatures",
    "title": "Daily Temperatures",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "Given daily temperatures, return an array where each position tells how many days must pass until a warmer temperature. Use zero if no warmer day exists.",
    "examples": [
      {
        "input": "temperatures = [73,74,75,71,69,72,76,73]",
        "output": "[1,1,4,2,1,1,0,0]"
      },
      {
        "input": "temperatures = [30,40,50,60]",
        "output": "[1,1,1,0]"
      }
    ],
    "constraints": [
      "1 <= temperatures.length <= 10^5",
      "30 <= temperatures[i] <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def dailyTemperatures(self, temperatures):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> dailyTemperatures(vector<int>& temperatures) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var dailyTemperatures = function(temperatures) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "73 74 75 71 69 72 76 73",
        "expectedOutput": "[1, 1, 4, 2, 1, 1, 0, 0]"
      },
      {
        "input": "30 40 50 60",
        "expectedOutput": "[1, 1, 1, 0]"
      }
    ]
  },
  {
    "problemNumber": 73,
    "id": "next-greater-element",
    "title": "Next Greater Element I",
    "difficulty": "Easy",
    "topic": "Stacks & Queues",
    "description": "For each element in nums1, find the first greater element to its right in nums2. Return -1 if no greater element exists.",
    "examples": [
      {
        "input": "nums1 = [4,1,2], nums2 = [1,3,4,2]",
        "output": "[-1,3,-1]"
      },
      {
        "input": "nums1 = [2,4], nums2 = [1,2,3,4]",
        "output": "[3,-1]"
      }
    ],
    "constraints": [
      "1 <= nums1.length <= nums2.length <= 1000",
      "All values are unique."
    ],
    "starterCode": {
      "python": "class Solution:\n    def nextGreaterElement(self, nums1, nums2):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] nextGreaterElement(int[] nums1, int[] nums2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var nextGreaterElement = function(nums1, nums2) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "4 1 2\n1 3 4 2",
        "expectedOutput": "[-1, 3, -1]"
      },
      {
        "input": "2 4\n1 2 3 4",
        "expectedOutput": "[3, -1]"
      }
    ]
  },
  {
    "problemNumber": 74,
    "id": "evaluate-reverse-polish",
    "title": "Evaluate Reverse Polish Notation",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "Evaluate an arithmetic expression written in Reverse Polish Notation. Valid operators are +, -, *, and /. Division truncates toward zero.",
    "examples": [
      {
        "input": "tokens = [\"2\",\"1\",\"+\",\"3\",\"*\"]",
        "output": "9"
      },
      {
        "input": "tokens = [\"4\",\"13\",\"5\",\"/\",\"+\"]",
        "output": "6"
      }
    ],
    "constraints": [
      "1 <= tokens.length <= 10^4",
      "Division by zero will not occur."
    ],
    "starterCode": {
      "python": "class Solution:\n    def evalRPN(self, tokens):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int evalRPN(String[] tokens) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int evalRPN(vector<string>& tokens) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var evalRPN = function(tokens) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 1 + 3 *",
        "expectedOutput": "9"
      },
      {
        "input": "4 13 5 / +",
        "expectedOutput": "6"
      }
    ]
  },
  {
    "problemNumber": 75,
    "id": "min-stack",
    "title": "Min Stack",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "Design a stack that supports push, pop, top and retrieving the minimum element in constant time.",
    "examples": [
      {
        "input": "push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()",
        "output": "[-3,0,-2]"
      },
      {
        "input": "push(5), getMin(), push(2), getMin()",
        "output": "[5,2]"
      }
    ],
    "constraints": [
      "-2^31 <= value <= 2^31 - 1",
      "All operations must run in O(1) time."
    ],
    "starterCode": {
      "python": "class Solution:\n    def MinStack(self, args):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public Object MinStack(int[] ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int MinStack(vector<int>& ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var MinStack = function(...args) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "push -2\npush 0\npush -3\ngetMin\npop\ntop\ngetMin",
        "expectedOutput": "[-3, 0, -2]"
      }
    ]
  },
  {
    "problemNumber": 76,
    "id": "largest-rectangle-histogram",
    "title": "Largest Rectangle in Histogram",
    "difficulty": "Hard",
    "topic": "Stacks & Queues",
    "description": "Given an array of histogram bar heights, find the area of the largest rectangle that can be formed.",
    "examples": [
      {
        "input": "heights = [2,1,5,6,2,3]",
        "output": "10"
      }
    ],
    "constraints": [
      "1 <= heights.length <= 10^5",
      "0 <= heights[i] <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def largestRectangleArea(self, heights):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int largestRectangleArea(int[] heights) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int largestRectangleArea(vector<int>& heights) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var largestRectangleArea = function(heights) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 1 5 6 2 3",
        "expectedOutput": "10"
      },
      {
        "input": "2 4",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 77,
    "id": "sliding-window-maximum",
    "title": "Sliding Window Maximum",
    "difficulty": "Hard",
    "topic": "Sliding Window",
    "description": "Given an integer array and a window size k, return the maximum value in every contiguous window of size k.",
    "examples": [
      {
        "input": "nums = [1,3,-1,-3,5,3,6,7], k = 3",
        "output": "[3,3,5,5,6,7]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^5",
      "1 <= k <= nums.length"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxSlidingWindow(self, nums, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> maxSlidingWindow(vector<int>& nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var maxSlidingWindow = function(nums, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 3 -1 -3 5 3 6 7\n3",
        "expectedOutput": "[3, 3, 5, 5, 6, 7]"
      }
    ]
  },
  {
    "problemNumber": 78,
    "id": "implement-queue-stacks",
    "title": "Implement Queue Using Stacks",
    "difficulty": "Easy",
    "topic": "Stacks & Queues",
    "description": "Implement a first-in-first-out queue using only stack operations. Support push, pop, peek and empty.",
    "examples": [
      {
        "input": "push(1), push(2), peek(), pop(), empty()",
        "output": "[1,1,false]"
      }
    ],
    "constraints": [
      "1 <= operations <= 100",
      "Queue operations must preserve FIFO order."
    ],
    "starterCode": {
      "python": "class Solution:\n    def MyQueue(self, args):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public Object MyQueue(int[] ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int MyQueue(vector<int>& ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var MyQueue = function(...args) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "push 1\npush 2\npeek\npop\nempty",
        "expectedOutput": "[1, 1, false]"
      }
    ]
  },
  {
    "problemNumber": 79,
    "id": "implement-stack-queues",
    "title": "Implement Stack Using Queues",
    "difficulty": "Easy",
    "topic": "Stacks & Queues",
    "description": "Implement a last-in-first-out stack using queues. Support push, pop, top and empty.",
    "examples": [
      {
        "input": "push(1), push(2), top(), pop(), empty()",
        "output": "[2,2,false]"
      }
    ],
    "constraints": [
      "1 <= operations <= 100",
      "Stack operations must preserve LIFO order."
    ],
    "starterCode": {
      "python": "class Solution:\n    def MyStack(self, args):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public Object MyStack(int[] ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int MyStack(vector<int>& ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var MyStack = function(...args) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "push 1\npush 2\ntop\npop\nempty",
        "expectedOutput": "[2, 2, false]"
      }
    ]
  },
  {
    "problemNumber": 80,
    "id": "asteroid-collision",
    "title": "Asteroid Collision",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "Asteroids move in a line. Positive values move right and negative values move left. Resolve collisions and return the remaining asteroids.",
    "examples": [
      {
        "input": "asteroids = [5,10,-5]",
        "output": "[5,10]"
      },
      {
        "input": "asteroids = [8,-8]",
        "output": "[]"
      }
    ],
    "constraints": [
      "2 <= asteroids.length <= 10^4",
      "-1000 <= asteroids[i] <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def asteroidCollision(self, asteroids):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] asteroidCollision(int[] asteroids) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> asteroidCollision(vector<int>& asteroids) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var asteroidCollision = function(asteroids) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "5 10 -5",
        "expectedOutput": "[5, 10]"
      },
      {
        "input": "8 -8",
        "expectedOutput": "[]"
      }
    ]
  },
  {
    "problemNumber": 81,
    "id": "remove-k-digits",
    "title": "Remove K Digits",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "Given a non-negative integer as a string, remove k digits so that the resulting number is as small as possible.",
    "examples": [
      {
        "input": "num = \"1432219\", k = 3",
        "output": "\"1219\""
      },
      {
        "input": "num = \"10200\", k = 1",
        "output": "\"200\""
      }
    ],
    "constraints": [
      "1 <= num.length <= 10^5",
      "0 <= k <= num.length"
    ],
    "starterCode": {
      "python": "class Solution:\n    def removeKdigits(self, num, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String removeKdigits(String num, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string removeKdigits(string num, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var removeKdigits = function(num, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "1432219\n3",
        "expectedOutput": "1219"
      },
      {
        "input": "10200\n1",
        "expectedOutput": "200"
      }
    ]
  },
  {
    "problemNumber": 82,
    "id": "simplify-path",
    "title": "Simplify Path",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "Convert an absolute Unix-style file path into its simplified canonical path.",
    "examples": [
      {
        "input": "path = \"/home//foo/\"",
        "output": "\"/home/foo\""
      },
      {
        "input": "path = \"/a/./b/../../c/\"",
        "output": "\"/c\""
      }
    ],
    "constraints": [
      "1 <= path.length <= 3000",
      "The path starts with a slash."
    ],
    "starterCode": {
      "python": "class Solution:\n    def simplifyPath(self, path):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String simplifyPath(String path) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string simplifyPath(string path) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var simplifyPath = function(path) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "/home//foo/",
        "expectedOutput": "/home/foo"
      },
      {
        "input": "/a/./b/../../c/",
        "expectedOutput": "/c"
      }
    ]
  },
  {
    "problemNumber": 83,
    "id": "online-stock-span",
    "title": "Online Stock Span",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "For each daily stock price, calculate the number of consecutive previous days with prices less than or equal to today's price.",
    "examples": [
      {
        "input": "prices = [100,80,60,70,60,75,85]",
        "output": "[1,1,1,2,1,4,6]"
      }
    ],
    "constraints": [
      "1 <= price <= 10^5",
      "At most 10^4 calls are made."
    ],
    "starterCode": {
      "python": "class Solution:\n    def StockSpanner(self, args):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public Object StockSpanner(int[] ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int StockSpanner(vector<int>& ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var StockSpanner = function(...args) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "100 80 60 70 60 75 85",
        "expectedOutput": "[1, 1, 1, 2, 1, 4, 6]"
      }
    ]
  },
  {
    "problemNumber": 84,
    "id": "implement-trie",
    "title": "Implement Trie (Prefix Tree)",
    "difficulty": "Medium",
    "topic": "Heaps & Tries",
    "description": "Design a Trie supporting insertion of words, exact-word search and prefix search.",
    "examples": [
      {
        "input": "insert(\"apple\"), search(\"apple\"), search(\"app\"), startsWith(\"app\")",
        "output": "[null,true,false,true]"
      }
    ],
    "constraints": [
      "1 <= word.length <= 2000",
      "Words contain lowercase English letters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def Trie(self, args):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public Object Trie(int[] ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int Trie(vector<int>& ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var Trie = function(...args) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "insert apple\nsearch apple\nsearch app\nstartsWith app",
        "expectedOutput": "[null, true, false, true]"
      }
    ]
  },
  {
    "problemNumber": 85,
    "id": "design-add-search-words",
    "title": "Design Add and Search Words Data Structure",
    "difficulty": "Medium",
    "topic": "Heaps & Tries",
    "description": "Design a data structure that adds words and searches words. The dot character matches any single letter.",
    "examples": [
      {
        "input": "addWord(\"bad\"), addWord(\"dad\"), search(\"pad\"), search(\"bad\"), search(\".ad\")",
        "output": "[false,true,true]"
      }
    ],
    "constraints": [
      "1 <= word.length <= 25",
      "Words contain lowercase English letters and dots in searches."
    ],
    "starterCode": {
      "python": "class Solution:\n    def WordDictionary(self, args):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public Object WordDictionary(int[] ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int WordDictionary(vector<int>& ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var WordDictionary = function(...args) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "add bad\nadd dad\nsearch pad\nsearch bad\nsearch .ad",
        "expectedOutput": "[null, null, false, true, true]"
      }
    ]
  },
  {
    "problemNumber": 86,
    "id": "top-k-frequent-elements",
    "title": "Top K Frequent Elements",
    "difficulty": "Medium",
    "topic": "Heaps & Tries",
    "description": "Given an integer array and k, return the k most frequent elements. The output may be in any order.",
    "examples": [
      {
        "input": "nums = [1,1,1,2,2,3], k = 2",
        "output": "[1,2]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^5",
      "k is between 1 and the number of unique elements."
    ],
    "starterCode": {
      "python": "class Solution:\n    def topKFrequent(self, nums, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> topKFrequent(vector<int>& nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var topKFrequent = function(nums, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 1 1 2 2 3\n2",
        "expectedOutput": "[1, 2]"
      }
    ]
  },
  {
    "problemNumber": 87,
    "id": "kth-largest-element",
    "title": "Kth Largest Element in an Array",
    "difficulty": "Medium",
    "topic": "Heaps & Tries",
    "description": "Find the kth largest element in an unsorted array. The kth largest element is based on sorted order, not distinct values.",
    "examples": [
      {
        "input": "nums = [3,2,1,5,6,4], k = 2",
        "output": "5"
      }
    ],
    "constraints": [
      "1 <= k <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findKthLargest(self, nums, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int findKthLargest(int[] nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findKthLargest(vector<int>& nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var findKthLargest = function(nums, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 2 1 5 6 4\n2",
        "expectedOutput": "5"
      },
      {
        "input": "3 2 3 1 2 4 5 5 6\n4",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 88,
    "id": "k-closest-points",
    "title": "K Closest Points to Origin",
    "difficulty": "Medium",
    "topic": "Heaps & Tries",
    "description": "Given points on a 2D plane, return the k points closest to the origin using Euclidean distance.",
    "examples": [
      {
        "input": "points = [[1,3],[-2,2]], k = 1",
        "output": "[[-2,2]]"
      }
    ],
    "constraints": [
      "1 <= k <= points.length <= 10^4",
      "-10^4 <= x,y <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def kClosest(self, points, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[][] kClosest(int[][] points, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0][0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> kClosest(vector<vector<int>>& points, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var kClosest = function(points, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 3\n-2 2\n1",
        "expectedOutput": "[[-2, 2]]"
      }
    ]
  },
  {
    "problemNumber": 89,
    "id": "merge-k-sorted-lists",
    "title": "Merge K Sorted Lists",
    "difficulty": "Hard",
    "topic": "Heaps & Tries",
    "description": "Merge an array of k sorted linked lists into one sorted linked list and return its head.",
    "examples": [
      {
        "input": "lists = [[1,4,5],[1,3,4],[2,6]]",
        "output": "[1,1,2,3,4,4,5,6]"
      }
    ],
    "constraints": [
      "k == lists.length",
      "0 <= total number of nodes <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def mergeKLists(self, lists):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode mergeKLists(ListNode[] lists) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* mergeKLists(vector<ListNode*>& lists) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var mergeKLists = function(lists) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 4 5\n1 3 4\n2 6",
        "expectedOutput": "[1, 1, 2, 3, 4, 4, 5, 6]"
      }
    ]
  },
  {
    "problemNumber": 90,
    "id": "task-scheduler",
    "title": "Task Scheduler",
    "difficulty": "Medium",
    "topic": "Heaps & Tries",
    "description": "Given tasks represented by capital letters and a cooldown interval n, find the minimum number of CPU intervals needed to complete all tasks.",
    "examples": [
      {
        "input": "tasks = [\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"], n = 2",
        "output": "8"
      }
    ],
    "constraints": [
      "1 <= tasks.length <= 10^4",
      "0 <= n <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def leastInterval(self, tasks, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int leastInterval(char[] tasks, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int leastInterval(vector<char>& tasks, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var leastInterval = function(tasks, n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "A A A B B B\n2",
        "expectedOutput": "8"
      }
    ]
  },
  {
    "problemNumber": 91,
    "id": "last-stone-weight",
    "title": "Last Stone Weight",
    "difficulty": "Easy",
    "topic": "Heaps & Tries",
    "description": "Repeatedly smash the two heaviest stones. If their weights differ, insert the difference. Return the final stone weight or zero.",
    "examples": [
      {
        "input": "stones = [2,7,4,1,8,1]",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= stones.length <= 30",
      "1 <= stones[i] <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def lastStoneWeight(self, stones):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int lastStoneWeight(int[] stones) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int lastStoneWeight(vector<int>& stones) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var lastStoneWeight = function(stones) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 7 4 1 8 1",
        "expectedOutput": "1"
      },
      {
        "input": "1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 92,
    "id": "kth-smallest-bst",
    "title": "Kth Smallest Element in a BST",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Given the root of a binary search tree and an integer k, return the kth smallest value in the tree.",
    "examples": [
      {
        "input": "root = [3,1,4,null,2], k = 1",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= k <= number of nodes <= 10^4",
      "All node values are unique."
    ],
    "starterCode": {
      "python": "class Solution:\n    def kthSmallest(self, root, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int kthSmallest(TreeNode root, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int kthSmallest(TreeNode* root, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var kthSmallest = function(root, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 1 4 null 2\n1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 93,
    "id": "validate-bst",
    "title": "Validate Binary Search Tree",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Determine whether a binary tree is a valid binary search tree. Every node in the left subtree must be smaller and every node in the right subtree larger.",
    "examples": [
      {
        "input": "root = [2,1,3]",
        "output": "true"
      },
      {
        "input": "root = [5,1,4,null,null,3,6]",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= number of nodes <= 10^4",
      "-2^31 <= Node.val <= 2^31 - 1"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isValidBST(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isValidBST(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isValidBST(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isValidBST = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "2 1 3",
        "expectedOutput": "true"
      },
      {
        "input": "5 1 4 null null 3 6",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 94,
    "id": "maximum-depth-binary-tree",
    "title": "Maximum Depth of Binary Tree",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Given the root of a binary tree, return its maximum depth, defined as the number of nodes along the longest root-to-leaf path.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "3"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxDepth(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxDepth(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxDepth(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxDepth = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 9 20 null null 15 7",
        "expectedOutput": "3"
      },
      {
        "input": "",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 95,
    "id": "invert-binary-tree",
    "title": "Invert Binary Tree",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Given the root of a binary tree, invert it by swapping the left and right child of every node.",
    "examples": [
      {
        "input": "root = [4,2,7,1,3,6,9]",
        "output": "[4,7,2,9,6,3,1]"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def invertTree(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public TreeNode invertTree(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    TreeNode* invertTree(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var invertTree = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "4 2 7 1 3 6 9",
        "expectedOutput": "[4, 7, 2, 9, 6, 3, 1]"
      }
    ]
  },
  {
    "problemNumber": 96,
    "id": "same-tree",
    "title": "Same Tree",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Given the roots of two binary trees, determine whether they have identical structure and node values.",
    "examples": [
      {
        "input": "p = [1,2,3], q = [1,2,3]",
        "output": "true"
      },
      {
        "input": "p = [1,2], q = [1,null,2]",
        "output": "false"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 100",
      "-10^4 <= Node.val <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isSameTree(self, p, q):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isSameTree(TreeNode p, TreeNode q) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isSameTree(TreeNode* p, TreeNode* q) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isSameTree = function(p, q) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3\n1 2 3",
        "expectedOutput": "true"
      },
      {
        "input": "1 2\n1 null 2",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 97,
    "id": "symmetric-tree",
    "title": "Symmetric Tree",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Determine whether a binary tree is a mirror image of itself around its centre.",
    "examples": [
      {
        "input": "root = [1,2,2,3,4,4,3]",
        "output": "true"
      },
      {
        "input": "root = [1,2,2,null,3,null,3]",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= number of nodes <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isSymmetric(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isSymmetric(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isSymmetric(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isSymmetric = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 2 3 4 4 3",
        "expectedOutput": "true"
      },
      {
        "input": "1 2 2 null 3 null 3",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 98,
    "id": "binary-tree-level-order",
    "title": "Binary Tree Level Order Traversal",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Return the level-order traversal of a binary tree, with values grouped by level from left to right.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[[3],[9,20],[15,7]]"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 2000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def levelOrder(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> levelOrder(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var levelOrder = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "3 9 20 null null 15 7",
        "expectedOutput": "[[3], [9, 20], [15, 7]]"
      }
    ]
  },
  {
    "problemNumber": 99,
    "id": "binary-tree-zigzag",
    "title": "Binary Tree Zigzag Level Order Traversal",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Return the level-order traversal of a binary tree, alternating the direction of traversal at each level.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[[3],[20,9],[15,7]]"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 2000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def zigzagLevelOrder(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> zigzagLevelOrder(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> zigzagLevelOrder(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var zigzagLevelOrder = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "3 9 20 null null 15 7",
        "expectedOutput": "[[3], [20, 9], [15, 7]]"
      }
    ]
  },
  {
    "problemNumber": 100,
    "id": "diameter-binary-tree",
    "title": "Diameter of Binary Tree",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Return the diameter of a binary tree, measured as the number of edges on the longest path between any two nodes.",
    "examples": [
      {
        "input": "root = [1,2,3,4,5]",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= number of nodes <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def diameterOfBinaryTree(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int diameterOfBinaryTree(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int diameterOfBinaryTree(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var diameterOfBinaryTree = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4 5",
        "expectedOutput": "3"
      },
      {
        "input": "1 2",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 101,
    "id": "balanced-binary-tree",
    "title": "Balanced Binary Tree",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Determine whether a binary tree is height-balanced. For every node, the heights of its left and right subtrees may differ by at most one.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "true"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 5000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isBalanced(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isBalanced(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isBalanced(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isBalanced = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "3 9 20 null null 15 7",
        "expectedOutput": "true"
      },
      {
        "input": "1 2 2 3 3 null null 4 4",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 102,
    "id": "path-sum",
    "title": "Path Sum",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Determine whether a root-to-leaf path exists whose node values add up to the given target sum.",
    "examples": [
      {
        "input": "root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22",
        "output": "true"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 5000",
      "-1000 <= Node.val <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def hasPathSum(self, root, targetSum):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean hasPathSum(TreeNode root, int targetSum) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool hasPathSum(TreeNode* root, int targetSum) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var hasPathSum = function(root, targetSum) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "5 4 8 11 null 13 4 7 2 null null null 1\n22",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "problemNumber": 103,
    "id": "path-sum-ii",
    "title": "Path Sum II",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Return all root-to-leaf paths whose node values add up to a given target sum.",
    "examples": [
      {
        "input": "root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22",
        "output": "[[5,4,11,2],[5,8,4,5]]"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 5000",
      "-1000 <= Node.val <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def pathSum(self, root, targetSum):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> pathSum(TreeNode root, int targetSum) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> pathSum(TreeNode* root, int targetSum) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var pathSum = function(root, targetSum) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "5 4 8 11 null 13 4 7 2 null null 5 1\n22",
        "expectedOutput": "[[5, 4, 11, 2], [5, 8, 4, 5]]"
      }
    ]
  },
  {
    "problemNumber": 104,
    "id": "lowest-common-ancestor-bst",
    "title": "Lowest Common Ancestor of a BST",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Given a binary search tree and two nodes, find their lowest common ancestor.",
    "examples": [
      {
        "input": "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8",
        "output": "6"
      }
    ],
    "constraints": [
      "2 <= number of nodes <= 10^5",
      "All node values are unique."
    ],
    "starterCode": {
      "python": "class Solution:\n    def lowestCommonAncestor(self, root, p, q):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var lowestCommonAncestor = function(root, p, q) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "6 2 8 0 4 7 9 null null 3 5\n2 8",
        "expectedOutput": "6"
      }
    ]
  },
  {
    "problemNumber": 105,
    "id": "construct-tree-preorder-inorder",
    "title": "Construct Binary Tree from Preorder and Inorder Traversal",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Build a binary tree from its preorder and inorder traversal arrays. Assume all values are unique.",
    "examples": [
      {
        "input": "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]",
        "output": "[3,9,20,null,null,15,7]"
      }
    ],
    "constraints": [
      "1 <= traversal.length <= 3000",
      "All values are unique."
    ],
    "starterCode": {
      "python": "class Solution:\n    def buildTree(self, preorder, inorder):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public TreeNode buildTree(int[] preorder, int[] inorder) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var buildTree = function(preorder, inorder) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "3 9 20 15 7\n9 3 15 20 7",
        "expectedOutput": "[3, 9, 20, null, null, 15, 7]"
      }
    ]
  },
  {
    "problemNumber": 106,
    "id": "flatten-binary-tree",
    "title": "Flatten Binary Tree to Linked List",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Flatten a binary tree into a linked list in-place following preorder traversal. Every node's left pointer must be null.",
    "examples": [
      {
        "input": "root = [1,2,5,3,4,null,6]",
        "output": "[1,null,2,null,3,null,4,null,5,null,6]"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 2000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def flatten(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public void flatten(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void flatten(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n};\n",
      "javascript": "var flatten = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Modify the input in-place.\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 5 3 4 null 6",
        "expectedOutput": "[1, null, 2, null, 3, null, 4, null, 5, null, 6]"
      }
    ]
  },
  {
    "problemNumber": 107,
    "id": "right-side-view",
    "title": "Binary Tree Right Side View",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Return the values visible when viewing a binary tree from its right side, ordered from top to bottom.",
    "examples": [
      {
        "input": "root = [1,2,3,null,5,null,4]",
        "output": "[1,3,4]"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def rightSideView(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> rightSideView(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> rightSideView(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var rightSideView = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 null 5 null 4",
        "expectedOutput": "[1, 3, 4]"
      }
    ]
  },
  {
    "problemNumber": 108,
    "id": "count-good-nodes",
    "title": "Count Good Nodes in Binary Tree",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "A node is good if no node on the path from the root to it has a greater value. Count all good nodes.",
    "examples": [
      {
        "input": "root = [3,1,4,3,null,1,5]",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= number of nodes <= 10^5",
      "-10^4 <= Node.val <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def goodNodes(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int goodNodes(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int goodNodes(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var goodNodes = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 1 4 3 null 1 5",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 109,
    "id": "subtree-of-another-tree",
    "title": "Subtree of Another Tree",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Determine whether a tree is a subtree of another tree. A subtree must match both structure and node values.",
    "examples": [
      {
        "input": "root = [3,4,5,1,2], subRoot = [4,1,2]",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= number of nodes in root <= 2000",
      "1 <= number of nodes in subRoot <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isSubtree(self, root, subRoot):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isSubtree(TreeNode root, TreeNode subRoot) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isSubtree(TreeNode* root, TreeNode* subRoot) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isSubtree = function(root, subRoot) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "3 4 5 1 2\n4 1 2",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "problemNumber": 110,
    "id": "serialize-deserialize-binary-tree",
    "title": "Serialize and Deserialize Binary Tree",
    "difficulty": "Hard",
    "topic": "Trees & BST",
    "description": "Design algorithms to convert a binary tree into a string and reconstruct the original tree from that string.",
    "examples": [
      {
        "input": "root = [1,2,3,null,null,4,5]",
        "output": "[1,2,3,null,null,4,5]"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 10^4",
      "The serialized representation must preserve tree structure."
    ],
    "starterCode": {
      "python": "class Solution:\n    def Codec(self, args):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public Object Codec(int[] ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int Codec(vector<int>& ...args) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var Codec = function(...args) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 null null 4 5",
        "expectedOutput": "[1, 2, 3, null, null, 4, 5]"
      }
    ]
  },
  {
    "problemNumber": 111,
    "id": "unique-paths",
    "title": "Unique Paths",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "A robot starts at the top-left corner of an m by n grid and can move only right or down. Return the number of possible paths to the bottom-right corner.",
    "examples": [
      {
        "input": "m = 3, n = 7",
        "output": "28"
      },
      {
        "input": "m = 3, n = 2",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= m,n <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def uniquePaths(self, m, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int uniquePaths(int m, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int uniquePaths(int m, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var uniquePaths = function(m, n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 7",
        "expectedOutput": "28"
      },
      {
        "input": "3 2",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "problemNumber": 112,
    "id": "minimum-path-sum",
    "title": "Minimum Path Sum",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Find a path from the top-left to bottom-right of a grid that minimises the sum of all visited cells. You may move only right or down.",
    "examples": [
      {
        "input": "grid = [[1,3,1],[1,5,1],[4,2,1]]",
        "output": "7"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 200",
      "0 <= grid[i][j] <= 200"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minPathSum(self, grid):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minPathSum(int[][] grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minPathSum(vector<vector<int>>& grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minPathSum = function(grid) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 3 1\n1 5 1\n4 2 1",
        "expectedOutput": "7"
      }
    ]
  },
  {
    "problemNumber": 113,
    "id": "house-robber",
    "title": "House Robber",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Given the amount of money at each house, determine the maximum amount you can rob without robbing two adjacent houses.",
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "4"
      },
      {
        "input": "nums = [2,7,9,3,1]",
        "output": "12"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 100",
      "0 <= nums[i] <= 400"
    ],
    "starterCode": {
      "python": "class Solution:\n    def rob(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int rob(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int rob(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var rob = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 1",
        "expectedOutput": "4"
      },
      {
        "input": "2 7 9 3 1",
        "expectedOutput": "12"
      }
    ]
  },
  {
    "problemNumber": 114,
    "id": "house-robber-ii",
    "title": "House Robber II",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Houses are arranged in a circle, so the first and last houses are adjacent. Find the maximum amount that can be robbed without robbing adjacent houses.",
    "examples": [
      {
        "input": "nums = [2,3,2]",
        "output": "3"
      },
      {
        "input": "nums = [1,2,3,1]",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 100",
      "0 <= nums[i] <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def rob(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int rob(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int rob(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var rob = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 3 2",
        "expectedOutput": "3"
      },
      {
        "input": "1 2 3 1",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 115,
    "id": "coin-change",
    "title": "Coin Change",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Given coin denominations and an amount, return the fewest number of coins needed to make that amount. Return -1 if it is impossible.",
    "examples": [
      {
        "input": "coins = [1,2,5], amount = 11",
        "output": "3"
      },
      {
        "input": "coins = [2], amount = 3",
        "output": "-1"
      }
    ],
    "constraints": [
      "1 <= coins.length <= 12",
      "0 <= amount <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def coinChange(self, coins, amount):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int coinChange(int[] coins, int amount) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var coinChange = function(coins, amount) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 5\n11",
        "expectedOutput": "3"
      },
      {
        "input": "2\n3",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 116,
    "id": "coin-change-ii",
    "title": "Coin Change II",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Given coin denominations and an amount, return the number of combinations that make up the amount. Each coin may be used unlimited times.",
    "examples": [
      {
        "input": "amount = 5, coins = [1,2,5]",
        "output": "4"
      },
      {
        "input": "amount = 3, coins = [2]",
        "output": "0"
      }
    ],
    "constraints": [
      "1 <= coins.length <= 300",
      "0 <= amount <= 5000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def change(self, amount, coins):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int change(int amount, int[] coins) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int change(int amount, vector<int>& coins) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var change = function(amount, coins) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "5\n1 2 5",
        "expectedOutput": "4"
      },
      {
        "input": "3\n2",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 117,
    "id": "longest-increasing-subsequence",
    "title": "Longest Increasing Subsequence",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Return the length of the longest strictly increasing subsequence in an integer array.",
    "examples": [
      {
        "input": "nums = [10,9,2,5,3,7,101,18]",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 2500",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def lengthOfLIS(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int lengthOfLIS(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int lengthOfLIS(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var lengthOfLIS = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "10 9 2 5 3 7 101 18",
        "expectedOutput": "4"
      },
      {
        "input": "0 1 0 3 2 3",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 118,
    "id": "longest-common-subsequence",
    "title": "Longest Common Subsequence",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Given two strings, return the length of their longest common subsequence. Characters must appear in the same relative order.",
    "examples": [
      {
        "input": "text1 = \"abcde\", text2 = \"ace\"",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= text1.length, text2.length <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def longestCommonSubsequence(self, text1, text2):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int longestCommonSubsequence(String text1, String text2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int longestCommonSubsequence(string text1, string text2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var longestCommonSubsequence = function(text1, text2) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "abcde\nace",
        "expectedOutput": "3"
      },
      {
        "input": "abc\nabc",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "problemNumber": 119,
    "id": "edit-distance",
    "title": "Edit Distance",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Find the minimum number of insertions, deletions or replacements required to convert one word into another.",
    "examples": [
      {
        "input": "word1 = \"horse\", word2 = \"ros\"",
        "output": "3"
      }
    ],
    "constraints": [
      "0 <= word1.length, word2.length <= 500"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minDistance(self, word1, word2):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minDistance(String word1, String word2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minDistance(string word1, string word2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minDistance = function(word1, word2) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "horse\nros",
        "expectedOutput": "3"
      },
      {
        "input": "intention\nexecution",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "problemNumber": 120,
    "id": "word-break",
    "title": "Word Break",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Given a string and a dictionary of words, determine whether the string can be segmented into a sequence of dictionary words.",
    "examples": [
      {
        "input": "s = \"leetcode\", wordDict = [\"leet\",\"code\"]",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= s.length <= 300",
      "1 <= wordDict.length <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def wordBreak(self, s, wordDict):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean wordBreak(String s, List<String> wordDict) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool wordBreak(string s, vector<string>& wordDict) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var wordBreak = function(s, wordDict) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "leetcode\nleet code",
        "expectedOutput": "true"
      },
      {
        "input": "catsandog\ncats dog sand and cat",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 121,
    "id": "decode-ways",
    "title": "Decode Ways",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "A message contains digits encoded as letters A through Z using values 1 through 26. Return the number of ways to decode the message.",
    "examples": [
      {
        "input": "s = \"12\"",
        "output": "2"
      },
      {
        "input": "s = \"226\"",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= s.length <= 100",
      "s contains only digits."
    ],
    "starterCode": {
      "python": "class Solution:\n    def numDecodings(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int numDecodings(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int numDecodings(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var numDecodings = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "12",
        "expectedOutput": "2"
      },
      {
        "input": "226",
        "expectedOutput": "3"
      },
      {
        "input": "06",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 122,
    "id": "partition-equal-subset-sum",
    "title": "Partition Equal Subset Sum",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Determine whether an array can be partitioned into two subsets whose sums are equal.",
    "examples": [
      {
        "input": "nums = [1,5,11,5]",
        "output": "true"
      },
      {
        "input": "nums = [1,2,3,5]",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 200",
      "1 <= nums[i] <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def canPartition(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean canPartition(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool canPartition(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var canPartition = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "1 5 11 5",
        "expectedOutput": "true"
      },
      {
        "input": "1 2 3 5",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 123,
    "id": "target-sum",
    "title": "Target Sum",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Assign either a plus or minus sign to every number in an array so that the resulting sum equals target. Return the number of assignments.",
    "examples": [
      {
        "input": "nums = [1,1,1,1,1], target = 3",
        "output": "5"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 20",
      "0 <= nums[i] <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findTargetSumWays(self, nums, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int findTargetSumWays(int[] nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findTargetSumWays(vector<int>& nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var findTargetSumWays = function(nums, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 1 1 1 1\n3",
        "expectedOutput": "5"
      },
      {
        "input": "1\n1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 124,
    "id": "maximum-product-word-lengths",
    "title": "Maximum Product of Word Lengths",
    "difficulty": "Medium",
    "topic": "Arrays",
    "description": "Given an array of words, find the maximum product of lengths of two words that share no common letters.",
    "examples": [
      {
        "input": "words = [\"abcw\",\"baz\",\"foo\",\"bar\",\"xtfn\",\"abcdef\"]",
        "output": "16"
      }
    ],
    "constraints": [
      "2 <= words.length <= 1000",
      "1 <= words[i].length <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxProduct(self, words):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxProduct(String[] words) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxProduct(vector<string>& words) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxProduct = function(words) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "abcw baz foo bar xtfn abcdef",
        "expectedOutput": "16"
      },
      {
        "input": "a ab abc d cd b",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 125,
    "id": "jump-game",
    "title": "Jump Game",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Each array element represents the maximum jump length from that position. Determine whether you can reach the last index starting at index zero.",
    "examples": [
      {
        "input": "nums = [2,3,1,1,4]",
        "output": "true"
      },
      {
        "input": "nums = [3,2,1,0,4]",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "0 <= nums[i] <= 10^5"
    ],
    "starterCode": {
      "python": "class Solution:\n    def canJump(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean canJump(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool canJump(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var canJump = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "2 3 1 1 4",
        "expectedOutput": "true"
      },
      {
        "input": "3 2 1 0 4",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 126,
    "id": "jump-game-ii",
    "title": "Jump Game II",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Find the minimum number of jumps needed to reach the last index. Each element represents the maximum jump length from that position.",
    "examples": [
      {
        "input": "nums = [2,3,1,1,4]",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "The last index is reachable."
    ],
    "starterCode": {
      "python": "class Solution:\n    def jump(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int jump(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int jump(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var jump = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 3 1 1 4",
        "expectedOutput": "2"
      },
      {
        "input": "2 3 0 1 4",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 127,
    "id": "gas-station",
    "title": "Gas Station",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "There are gas stations arranged in a circle. Given the gas available and the cost to travel to the next station, return the starting station index that allows completing the circuit, or -1 if impossible.",
    "examples": [
      {
        "input": "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= gas.length <= 10^5",
      "gas.length == cost.length"
    ],
    "starterCode": {
      "python": "class Solution:\n    def canCompleteCircuit(self, gas, cost):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int canCompleteCircuit(int[] gas, int[] cost) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var canCompleteCircuit = function(gas, cost) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4 5\n3 4 5 1 2",
        "expectedOutput": "3"
      },
      {
        "input": "2 3 4\n3 4 3",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 128,
    "id": "candy",
    "title": "Candy",
    "difficulty": "Hard",
    "topic": "Greedy",
    "description": "Distribute candies to children according to their ratings. Each child must receive at least one candy, and children with higher ratings than their neighbours must receive more candies. Minimise the total.",
    "examples": [
      {
        "input": "ratings = [1,0,2]",
        "output": "5"
      }
    ],
    "constraints": [
      "1 <= ratings.length <= 2 * 10^4",
      "0 <= ratings[i] <= 2 * 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def candy(self, ratings):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int candy(int[] ratings) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int candy(vector<int>& ratings) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var candy = function(ratings) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 0 2",
        "expectedOutput": "5"
      },
      {
        "input": "1 2 2",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 129,
    "id": "non-overlapping-intervals",
    "title": "Non-overlapping Intervals",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Given intervals, find the minimum number of intervals to remove so that the remaining intervals do not overlap.",
    "examples": [
      {
        "input": "intervals = [[1,2],[2,3],[3,4],[1,3]]",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= intervals.length <= 10^5",
      "Intervals have start < end."
    ],
    "starterCode": {
      "python": "class Solution:\n    def eraseOverlapIntervals(self, intervals):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int eraseOverlapIntervals(int[][] intervals) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int eraseOverlapIntervals(vector<vector<int>>& intervals) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var eraseOverlapIntervals = function(intervals) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2\n2 3\n3 4\n1 3",
        "expectedOutput": "1"
      },
      {
        "input": "1 2\n1 2\n1 2",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 130,
    "id": "meeting-rooms",
    "title": "Meeting Rooms",
    "difficulty": "Easy",
    "topic": "Greedy",
    "description": "Given meeting time intervals, determine whether a person can attend every meeting without any overlap.",
    "examples": [
      {
        "input": "intervals = [[0,30],[5,10],[15,20]]",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= intervals.length <= 10^4",
      "Each interval has a start time smaller than its end time."
    ],
    "starterCode": {
      "python": "class Solution:\n    def canAttendMeetings(self, intervals):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean canAttendMeetings(int[][] intervals) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool canAttendMeetings(vector<vector<int>>& intervals) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var canAttendMeetings = function(intervals) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "0 30\n5 10\n15 20",
        "expectedOutput": "false"
      },
      {
        "input": "7 10\n2 4",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "problemNumber": 131,
    "id": "meeting-rooms-ii",
    "title": "Meeting Rooms II",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Given meeting time intervals, return the minimum number of conference rooms required so that all meetings can take place.",
    "examples": [
      {
        "input": "intervals = [[0,30],[5,10],[15,20]]",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= intervals.length <= 10^4",
      "0 <= start < end <= 10^6"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minMeetingRooms(self, intervals):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minMeetingRooms(int[][] intervals) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minMeetingRooms(vector<vector<int>>& intervals) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minMeetingRooms = function(intervals) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "0 30\n5 10\n15 20",
        "expectedOutput": "2"
      },
      {
        "input": "7 10\n2 4",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 132,
    "id": "insert-interval",
    "title": "Insert Interval",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Given a sorted list of non-overlapping intervals and a new interval, insert the new interval and merge overlaps.",
    "examples": [
      {
        "input": "intervals = [[1,3],[6,9]], newInterval = [2,5]",
        "output": "[[1,5],[6,9]]"
      }
    ],
    "constraints": [
      "0 <= intervals.length <= 10^4",
      "Intervals are sorted and non-overlapping."
    ],
    "starterCode": {
      "python": "class Solution:\n    def insert(self, intervals, newInterval):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[][] insert(int[][] intervals, int[] newInterval) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0][0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var insert = function(intervals, newInterval) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 3\n6 9\n2 5",
        "expectedOutput": "[[1, 5], [6, 9]]"
      }
    ]
  },
  {
    "problemNumber": 133,
    "id": "merge-intervals",
    "title": "Merge Intervals",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Given an array of intervals, merge all overlapping intervals and return the resulting non-overlapping intervals.",
    "examples": [
      {
        "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        "output": "[[1,6],[8,10],[15,18]]"
      }
    ],
    "constraints": [
      "1 <= intervals.length <= 10^4",
      "Intervals may overlap."
    ],
    "starterCode": {
      "python": "class Solution:\n    def merge(self, intervals):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[][] merge(int[][] intervals) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0][0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var merge = function(intervals) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 3\n2 6\n8 10\n15 18",
        "expectedOutput": "[[1, 6], [8, 10], [15, 18]]"
      }
    ]
  },
  {
    "problemNumber": 134,
    "id": "partition-labels",
    "title": "Partition Labels",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Partition a string into as many parts as possible so that each letter appears in at most one part. Return the sizes of the parts.",
    "examples": [
      {
        "input": "s = \"ababcbacadefegdehijhklij\"",
        "output": "[9,7,8]"
      }
    ],
    "constraints": [
      "1 <= s.length <= 500",
      "s contains lowercase English letters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def partitionLabels(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> partitionLabels(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> partitionLabels(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var partitionLabels = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "ababcbacadefegdehijhklij",
        "expectedOutput": "[9, 7, 8]"
      }
    ]
  },
  {
    "problemNumber": 135,
    "id": "assign-cookies",
    "title": "Assign Cookies",
    "difficulty": "Easy",
    "topic": "Greedy",
    "description": "Assign cookies to children so that each child receives at most one cookie and is satisfied when the cookie size is at least their greed factor. Maximise the number of satisfied children.",
    "examples": [
      {
        "input": "g = [1,2,3], s = [1,1]",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= g.length, s.length <= 3 * 10^4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findContentChildren(self, g, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int findContentChildren(int[] g, int[] s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findContentChildren(vector<int>& g, vector<int>& s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var findContentChildren = function(g, s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3\n1 1",
        "expectedOutput": "1"
      },
      {
        "input": "1 2\n1 2 3",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 136,
    "id": "activity-selection",
    "title": "Activity Selection",
    "difficulty": "Easy",
    "topic": "Greedy",
    "description": "Given activities with start and finish times, select the maximum number of mutually compatible activities.",
    "examples": [
      {
        "input": "start = [1,3,0,5,8,5], finish = [2,4,6,7,9,9]",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= number of activities <= 10^5",
      "Each activity has start < finish."
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxActivities(self, start, finish):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxActivities(int[] start, int[] finish) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxActivities(vector<int>& start, vector<int>& finish) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxActivities = function(start, finish) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 3 0 5 8 5\n2 4 6 7 9 9",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 137,
    "id": "subsets",
    "title": "Subsets",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Given an array of unique integers, return all possible subsets, including the empty set and the original set.",
    "examples": [
      {
        "input": "nums = [1,2,3]",
        "output": "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10",
      "All values are unique."
    ],
    "starterCode": {
      "python": "class Solution:\n    def subsets(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> subsets(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> subsets(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var subsets = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3",
        "expectedOutput": "[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]"
      }
    ]
  },
  {
    "problemNumber": 138,
    "id": "subsets-ii",
    "title": "Subsets II",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Given an integer array that may contain duplicates, return all possible unique subsets.",
    "examples": [
      {
        "input": "nums = [1,2,2]",
        "output": "[[],[1],[1,2],[1,2,2],[2],[2,2]]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10",
      "-10 <= nums[i] <= 10"
    ],
    "starterCode": {
      "python": "class Solution:\n    def subsetsWithDup(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> subsetsWithDup(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> subsetsWithDup(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var subsetsWithDup = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 2",
        "expectedOutput": "[[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]"
      }
    ]
  },
  {
    "problemNumber": 139,
    "id": "permutations",
    "title": "Permutations",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Given an array of distinct integers, return all possible permutations of its elements.",
    "examples": [
      {
        "input": "nums = [1,2,3]",
        "output": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 6",
      "All values are unique."
    ],
    "starterCode": {
      "python": "class Solution:\n    def permute(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> permute(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> permute(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var permute = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3",
        "expectedOutput": "[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]"
      }
    ]
  },
  {
    "problemNumber": 140,
    "id": "permutations-ii",
    "title": "Permutations II",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Given an array that may contain duplicate values, return all unique permutations.",
    "examples": [
      {
        "input": "nums = [1,1,2]",
        "output": "[[1,1,2],[1,2,1],[2,1,1]]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 8",
      "-10 <= nums[i] <= 10"
    ],
    "starterCode": {
      "python": "class Solution:\n    def permuteUnique(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> permuteUnique(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> permuteUnique(vector<int>& nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var permuteUnique = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 1 2",
        "expectedOutput": "[[1, 1, 2], [1, 2, 1], [2, 1, 1]]"
      }
    ]
  },
  {
    "problemNumber": 141,
    "id": "combination-sum",
    "title": "Combination Sum",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Given distinct candidate numbers and a target, return all unique combinations that sum to the target. A candidate may be used unlimited times.",
    "examples": [
      {
        "input": "candidates = [2,3,6,7], target = 7",
        "output": "[[2,2,3],[7]]"
      }
    ],
    "constraints": [
      "1 <= candidates.length <= 30",
      "2 <= candidates[i] <= 40"
    ],
    "starterCode": {
      "python": "class Solution:\n    def combinationSum(self, candidates, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> combinationSum(int[] candidates, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var combinationSum = function(candidates, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "2 3 6 7\n7",
        "expectedOutput": "[[2, 2, 3], [7]]"
      }
    ]
  },
  {
    "problemNumber": 142,
    "id": "combination-sum-ii",
    "title": "Combination Sum II",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Find unique combinations that sum to a target. Each candidate may be used only once, and the input may contain duplicates.",
    "examples": [
      {
        "input": "candidates = [10,1,2,7,6,1,5], target = 8",
        "output": "[[1,1,6],[1,2,5],[1,7],[2,6]]"
      }
    ],
    "constraints": [
      "1 <= candidates.length <= 100",
      "1 <= candidates[i] <= 50"
    ],
    "starterCode": {
      "python": "class Solution:\n    def combinationSum2(self, candidates, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> combinationSum2(int[] candidates, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var combinationSum2 = function(candidates, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "10 1 2 7 6 1 5\n8",
        "expectedOutput": "[[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]"
      }
    ]
  },
  {
    "problemNumber": 143,
    "id": "letter-combinations-phone",
    "title": "Letter Combinations of a Phone Number",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Given a string of digits from 2 to 9, return all possible letter combinations based on the telephone keypad mapping.",
    "examples": [
      {
        "input": "digits = \"23\"",
        "output": "[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]"
      }
    ],
    "constraints": [
      "0 <= digits.length <= 4",
      "digits contains digits from 2 to 9."
    ],
    "starterCode": {
      "python": "class Solution:\n    def letterCombinations(self, digits):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<String> letterCombinations(String digits) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<string> letterCombinations(string digits) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var letterCombinations = function(digits) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "23",
        "expectedOutput": "[\"ad\", \"ae\", \"af\", \"bd\", \"be\", \"bf\", \"cd\", \"ce\", \"cf\"]"
      }
    ]
  },
  {
    "problemNumber": 144,
    "id": "generate-parentheses",
    "title": "Generate Parentheses",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Given n pairs of parentheses, generate all combinations that form valid balanced parentheses strings.",
    "examples": [
      {
        "input": "n = 3",
        "output": "[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]"
      }
    ],
    "constraints": [
      "1 <= n <= 8"
    ],
    "starterCode": {
      "python": "class Solution:\n    def generateParenthesis(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<String> generateParenthesis(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<string> generateParenthesis(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var generateParenthesis = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "3",
        "expectedOutput": "[\"((()))\", \"(()())\", \"(())()\", \"()(())\", \"()()()\"]"
      }
    ]
  },
  {
    "problemNumber": 145,
    "id": "word-search",
    "title": "Word Search",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Given a character grid and a word, determine whether the word exists by following adjacent horizontal or vertical cells without reusing a cell.",
    "examples": [
      {
        "input": "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCCED\"",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 6",
      "1 <= word.length <= 15"
    ],
    "starterCode": {
      "python": "class Solution:\n    def exist(self, board, word):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean exist(char[][] board, String word) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool exist(vector<vector<char>>& board, string word) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var exist = function(board, word) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "A B C E\nS F C S\nA D E E\nABCCED",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "problemNumber": 146,
    "id": "palindrome-partitioning",
    "title": "Palindrome Partitioning",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Partition a string so that every substring in each partition is a palindrome. Return all possible palindrome partitions.",
    "examples": [
      {
        "input": "s = \"aab\"",
        "output": "[[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]"
      }
    ],
    "constraints": [
      "1 <= s.length <= 16",
      "s contains lowercase English letters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def partition(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<String>> partition(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<string>> partition(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var partition = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "aab",
        "expectedOutput": "[[\"a\", \"a\", \"b\"], [\"aa\", \"b\"]]"
      }
    ]
  },
  {
    "problemNumber": 147,
    "id": "n-queens",
    "title": "N-Queens",
    "difficulty": "Hard",
    "topic": "Backtracking",
    "description": "Place n queens on an n by n chessboard so that no two queens attack each other. Return all distinct valid board arrangements.",
    "examples": [
      {
        "input": "n = 4",
        "output": "2 solutions"
      }
    ],
    "constraints": [
      "1 <= n <= 9"
    ],
    "starterCode": {
      "python": "class Solution:\n    def solveNQueens(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<String>> solveNQueens(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<string>> solveNQueens(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var solveNQueens = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "4",
        "expectedOutput": "2"
      },
      {
        "input": "1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 148,
    "id": "sudoku-solver",
    "title": "Sudoku Solver",
    "difficulty": "Hard",
    "topic": "Backtracking",
    "description": "Solve a partially completed 9 by 9 Sudoku board by filling empty cells. Every row, column and 3 by 3 box must contain digits 1 through 9 exactly once.",
    "examples": [
      {
        "input": "board = 9x9 Sudoku grid",
        "output": "Completed valid Sudoku board"
      }
    ],
    "constraints": [
      "board.length == 9",
      "Each row contains 9 characters."
    ],
    "starterCode": {
      "python": "class Solution:\n    def solveSudoku(self, board):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public void solveSudoku(char[][] board) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void solveSudoku(vector<vector<char>>& board) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n};\n",
      "javascript": "var solveSudoku = function(board) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Modify the input in-place.\n};\n"
    },
    "testCases": [
      {
        "input": "534678912\n672195348\n198342567\n859761423\n426853791\n713924856\n961537284\n287419635\n345286179",
        "expectedOutput": "valid"
      }
    ]
  },
  {
    "problemNumber": 149,
    "id": "combination-sum-iii",
    "title": "Combination Sum III",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Find all combinations of k distinct numbers from 1 through 9 that add up to n. Each number may be used only once.",
    "examples": [
      {
        "input": "k = 3, n = 7",
        "output": "[[1,2,4]]"
      }
    ],
    "constraints": [
      "2 <= k <= 9",
      "1 <= n <= 60"
    ],
    "starterCode": {
      "python": "class Solution:\n    def combinationSum3(self, k, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> combinationSum3(int k, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> combinationSum3(int k, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var combinationSum3 = function(k, n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "3 7",
        "expectedOutput": "[[1, 2, 4]]"
      },
      {
        "input": "3 9",
        "expectedOutput": "[[1, 2, 6], [1, 3, 5], [2, 3, 4]]"
      }
    ]
  },
  {
    "problemNumber": 150,
    "id": "restore-ip-addresses",
    "title": "Restore IP Addresses",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Given a string of digits, return all possible valid IP addresses that can be formed by inserting three dots.",
    "examples": [
      {
        "input": "s = \"25525511135\"",
        "output": "[\"255.255.11.135\",\"255.255.111.35\"]"
      }
    ],
    "constraints": [
      "1 <= s.length <= 20",
      "s contains only digits."
    ],
    "starterCode": {
      "python": "class Solution:\n    def restoreIpAddresses(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<String> restoreIpAddresses(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<string> restoreIpAddresses(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var restoreIpAddresses = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "25525511135",
        "expectedOutput": "[\"255.255.11.135\", \"255.255.111.35\"]"
      }
    ]
  },
  {
    "problemNumber": 151,
    "id": "number-of-islands",
    "title": "Number of Islands",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given a grid of land and water, count the number of islands. Land cells are connected horizontally or vertically.",
    "examples": [
      {
        "input": "grid = [[\"1\",\"1\",\"0\"],[\"1\",\"0\",\"0\"],[\"0\",\"0\",\"1\"]]",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 300",
      "grid contains only 0 and 1."
    ],
    "starterCode": {
      "python": "class Solution:\n    def numIslands(self, grid):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int numIslands(char[][] grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int numIslands(vector<vector<char>>& grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var numIslands = function(grid) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "110\n100\n001",
        "expectedOutput": "2"
      },
      {
        "input": "111\n010\n111",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 152,
    "id": "max-area-island",
    "title": "Max Area of Island",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given a binary grid, return the largest area of an island. An island consists of horizontally or vertically connected cells containing 1.",
    "examples": [
      {
        "input": "grid = [[0,0,1],[1,1,1],[0,1,0]]",
        "output": "5"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 50",
      "grid contains only 0 and 1."
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxAreaOfIsland(self, grid):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxAreaOfIsland(int[][] grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxAreaOfIsland(vector<vector<int>>& grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxAreaOfIsland = function(grid) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "0 0 1\n1 1 1\n0 1 0",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "problemNumber": 153,
    "id": "clone-graph",
    "title": "Clone Graph",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given a reference to a node in a connected undirected graph, return a deep copy of the graph.",
    "examples": [
      {
        "input": "adjList = [[2,4],[1,3],[2,4],[1,3]]",
        "output": "Equivalent cloned adjacency list"
      }
    ],
    "constraints": [
      "0 <= number of nodes <= 100",
      "Nodes are labelled from 1 to 100."
    ],
    "starterCode": {
      "python": "class Solution:\n    def cloneGraph(self, node):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public Node cloneGraph(Node node) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    Node* cloneGraph(Node* node) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var cloneGraph = function(node) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "2 4\n1 3\n2 4\n1 3",
        "expectedOutput": "2 4\n1 3\n2 4\n1 3"
      }
    ]
  },
  {
    "problemNumber": 154,
    "id": "course-schedule",
    "title": "Course Schedule",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given course prerequisites, determine whether all courses can be completed. A cycle in the prerequisite graph makes completion impossible.",
    "examples": [
      {
        "input": "numCourses = 2, prerequisites = [[1,0]]",
        "output": "true"
      },
      {
        "input": "numCourses = 2, prerequisites = [[1,0],[0,1]]",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= numCourses <= 2000",
      "0 <= prerequisites.length <= 5000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def canFinish(self, numCourses, prerequisites):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var canFinish = function(numCourses, prerequisites) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "2\n1 0",
        "expectedOutput": "true"
      },
      {
        "input": "2\n1 0\n0 1",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 155,
    "id": "course-schedule-ii",
    "title": "Course Schedule II",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Return an ordering of courses that allows all courses to be completed while respecting prerequisites. Return an empty array if no valid ordering exists.",
    "examples": [
      {
        "input": "numCourses = 2, prerequisites = [[1,0]]",
        "output": "[0,1]"
      }
    ],
    "constraints": [
      "1 <= numCourses <= 2000",
      "0 <= prerequisites.length <= 5000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findOrder(self, numCourses, prerequisites):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] findOrder(int numCourses, int[][] prerequisites) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var findOrder = function(numCourses, prerequisites) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "2\n1 0",
        "expectedOutput": "[0, 1]"
      },
      {
        "input": "2\n1 0\n0 1",
        "expectedOutput": "[]"
      }
    ]
  },
  {
    "problemNumber": 156,
    "id": "rotting-oranges",
    "title": "Rotting Oranges",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "In a grid, rotten oranges infect adjacent fresh oranges every minute. Return the minimum minutes required for all oranges to rot, or -1 if impossible.",
    "examples": [
      {
        "input": "grid = [[2,1,1],[1,1,0],[0,1,1]]",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 10",
      "Grid values are 0, 1 or 2."
    ],
    "starterCode": {
      "python": "class Solution:\n    def orangesRotting(self, grid):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int orangesRotting(int[][] grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int orangesRotting(vector<vector<int>>& grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var orangesRotting = function(grid) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 1 1\n1 1 0\n0 1 1",
        "expectedOutput": "4"
      },
      {
        "input": "0 2",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 157,
    "id": "walls-and-gates",
    "title": "Walls and Gates",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given a grid containing walls, gates and empty rooms, fill each empty room with its distance to the nearest gate. Walls remain unchanged.",
    "examples": [
      {
        "input": "rooms = [[INF,-1,0],[INF,INF,INF],[INF,-1,INF]]",
        "output": "Distances to nearest gate"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 250",
      "Walls are -1 and gates are 0."
    ],
    "starterCode": {
      "python": "class Solution:\n    def wallsAndGates(self, rooms):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public void wallsAndGates(int[][] rooms) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void wallsAndGates(vector<vector<int>>& rooms) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n};\n",
      "javascript": "var wallsAndGates = function(rooms) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Modify the input in-place.\n};\n"
    },
    "testCases": [
      {
        "input": "2147483647 -1 0\n2147483647 2147483647 2147483647\n2147483647 -1 2147483647",
        "expectedOutput": "3 -1 0\n2 1 1\n3 -1 2"
      }
    ]
  },
  {
    "problemNumber": 158,
    "id": "pacific-atlantic-water-flow",
    "title": "Pacific Atlantic Water Flow",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given an elevation matrix, return cells from which water can flow to both the Pacific and Atlantic oceans. Water flows to neighbouring cells of equal or lower height.",
    "examples": [
      {
        "input": "heights = [[1,2,2],[3,2,3],[2,4,5]]",
        "output": "Cells reaching both oceans"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 200",
      "0 <= heights[i][j] <= 10^5"
    ],
    "starterCode": {
      "python": "class Solution:\n    def pacificAtlantic(self, heights):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> pacificAtlantic(int[][] heights) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var pacificAtlantic = function(heights) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 2\n3 2 3\n2 4 5",
        "expectedOutput": "[[0, 2], [1, 0], [1, 2], [2, 0], [2, 1], [2, 2]]"
      }
    ]
  },
  {
    "problemNumber": 159,
    "id": "redundant-connection",
    "title": "Redundant Connection",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "An undirected graph began as a tree, then one extra edge was added. Find an edge that can be removed to restore a tree.",
    "examples": [
      {
        "input": "edges = [[1,2],[1,3],[2,3]]",
        "output": "[2,3]"
      }
    ],
    "constraints": [
      "3 <= edges.length <= 1000",
      "Edges connect distinct nodes."
    ],
    "starterCode": {
      "python": "class Solution:\n    def findRedundantConnection(self, edges):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] findRedundantConnection(int[][] edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> findRedundantConnection(vector<vector<int>>& edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var findRedundantConnection = function(edges) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2\n1 3\n2 3",
        "expectedOutput": "[2, 3]"
      }
    ]
  },
  {
    "problemNumber": 160,
    "id": "graph-valid-tree",
    "title": "Graph Valid Tree",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given n nodes and undirected edges, determine whether the graph forms a valid tree: it must be connected and contain no cycles.",
    "examples": [
      {
        "input": "n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= n <= 2000",
      "0 <= edges.length <= 5000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def validTree(self, n, edges):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean validTree(int n, int[][] edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool validTree(int n, vector<vector<int>>& edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var validTree = function(n, edges) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "5\n0 1\n0 2\n0 3\n1 4",
        "expectedOutput": "true"
      },
      {
        "input": "5\n0 1\n1 2\n2 3\n1 3\n1 4",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 161,
    "id": "network-delay-time",
    "title": "Network Delay Time",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given directed weighted edges and a starting node, find the time required for all nodes to receive a signal. Return -1 if some nodes cannot be reached.",
    "examples": [
      {
        "input": "times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= n <= 100",
      "1 <= times.length <= 6000",
      "Edge weights are positive."
    ],
    "starterCode": {
      "python": "class Solution:\n    def networkDelayTime(self, times, n, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int networkDelayTime(int[][] times, int n, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int networkDelayTime(vector<vector<int>>& times, int n, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var networkDelayTime = function(times, n, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 1 1\n2 3 1\n3 4 1\n4 2",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 162,
    "id": "cheapest-flights-k-stops",
    "title": "Cheapest Flights Within K Stops",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Find the cheapest price from a source city to a destination city using at most k stops. Return -1 if no valid route exists.",
    "examples": [
      {
        "input": "n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, k = 1",
        "output": "700"
      }
    ],
    "constraints": [
      "1 <= n <= 100",
      "0 <= flights.length <= n * (n - 1) / 2"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findCheapestPrice(self, n, flights, src, dst, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var findCheapestPrice = function(n, flights, src, dst, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "4\n0 1 100\n1 2 100\n2 0 100\n1 3 600\n2 3 200\n0 3 1",
        "expectedOutput": "700"
      }
    ]
  },
  {
    "problemNumber": 163,
    "id": "minimum-height-trees",
    "title": "Minimum Height Trees",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given an undirected tree, return all root labels that produce trees of minimum height.",
    "examples": [
      {
        "input": "n = 4, edges = [[1,0],[1,2],[1,3]]",
        "output": "[1]"
      }
    ],
    "constraints": [
      "1 <= n <= 2 * 10^4",
      "The input graph is a tree."
    ],
    "starterCode": {
      "python": "class Solution:\n    def findMinHeightTrees(self, n, edges):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> findMinHeightTrees(int n, int[][] edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> findMinHeightTrees(int n, vector<vector<int>>& edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var findMinHeightTrees = function(n, edges) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "4\n1 0\n1 2\n1 3",
        "expectedOutput": "[1]"
      }
    ]
  },
  {
    "problemNumber": 164,
    "id": "word-ladder",
    "title": "Word Ladder",
    "difficulty": "Hard",
    "topic": "Graphs",
    "description": "Transform a begin word into an end word by changing one letter at a time. Every intermediate word must belong to the supplied dictionary. Return the shortest transformation length.",
    "examples": [
      {
        "input": "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]",
        "output": "5"
      }
    ],
    "constraints": [
      "1 <= beginWord.length <= 10",
      "All words have equal length."
    ],
    "starterCode": {
      "python": "class Solution:\n    def ladderLength(self, beginWord, endWord, wordList):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int ladderLength(String beginWord, String endWord, List<String> wordList) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var ladderLength = function(beginWord, endWord, wordList) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "hit\ncog\nhot dot dog lot log cog",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "problemNumber": 165,
    "id": "surrounded-regions",
    "title": "Surrounded Regions",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Capture regions of O cells that are completely surrounded by X cells. O cells connected to the border must remain unchanged.",
    "examples": [
      {
        "input": "board = [[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"O\",\"X\"],[\"X\",\"X\",\"O\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]",
        "output": "Captured board"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 200",
      "board contains X and O."
    ],
    "starterCode": {
      "python": "class Solution:\n    def solve(self, board):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public void solve(char[][] board) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void solve(vector<vector<char>>& board) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n};\n",
      "javascript": "var solve = function(board) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Modify the input in-place.\n};\n"
    },
    "testCases": [
      {
        "input": "X X X X\nX O O X\nX X O X\nX O X X",
        "expectedOutput": "X X X X\nX X X X\nX X X X\nX O X X"
      }
    ]
  },
  {
    "problemNumber": 166,
    "id": "open-lock",
    "title": "Open the Lock",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "A lock has four wheels, each showing a digit from 0 to 9. Find the minimum number of turns needed to reach the target from 0000 without entering any deadend.",
    "examples": [
      {
        "input": "deadends = [\"0201\",\"0101\",\"0102\",\"1212\",\"2002\"], target = \"0202\"",
        "output": "6"
      }
    ],
    "constraints": [
      "1 <= deadends.length <= 500",
      "target contains four digits."
    ],
    "starterCode": {
      "python": "class Solution:\n    def openLock(self, deadends, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int openLock(String[] deadends, String target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int openLock(vector<string>& deadends, string target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var openLock = function(deadends, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "0201 0101 0102 1212 2002\n0202",
        "expectedOutput": "6"
      }
    ]
  },
  {
    "problemNumber": 167,
    "id": "minimum-genetic-mutation",
    "title": "Minimum Genetic Mutation",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Find the minimum number of single-character mutations needed to change a start gene into an end gene. Every intermediate gene must exist in the bank.",
    "examples": [
      {
        "input": "start = \"AACCGGTT\", end = \"AACCGGTA\", bank = [\"AACCGGTA\"]",
        "output": "1"
      }
    ],
    "constraints": [
      "8 characters per gene",
      "Gene characters are A, C, G and T."
    ],
    "starterCode": {
      "python": "class Solution:\n    def minMutation(self, startGene, endGene, bank):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minMutation(String startGene, String endGene, String[] bank) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minMutation(string startGene, string endGene, vector<string>& bank) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minMutation = function(startGene, endGene, bank) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "AACCGGTT\nAACCGGTA\nAACCGGTA",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 168,
    "id": "all-paths-source-target",
    "title": "All Paths From Source to Target",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given a directed acyclic graph, return every possible path from node 0 to node n - 1.",
    "examples": [
      {
        "input": "graph = [[1,2],[3],[3],[]]",
        "output": "[[0,1,3],[0,2,3]]"
      }
    ],
    "constraints": [
      "2 <= graph.length <= 15",
      "The graph is acyclic."
    ],
    "starterCode": {
      "python": "class Solution:\n    def allPathsSourceTarget(self, graph):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> allPathsSourceTarget(int[][] graph) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> allPathsSourceTarget(vector<vector<int>>& graph) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var allPathsSourceTarget = function(graph) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2\n3\n3\n",
        "expectedOutput": "[[0, 1, 3], [0, 2, 3]]"
      }
    ]
  },
  {
    "problemNumber": 169,
    "id": "shortest-path-binary-matrix",
    "title": "Shortest Path in Binary Matrix",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Find the shortest clear path from the top-left to bottom-right of a binary square matrix. Movement is allowed in eight directions.",
    "examples": [
      {
        "input": "grid = [[0,1],[1,0]]",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= grid.length <= 100",
      "Cells contain 0 or 1."
    ],
    "starterCode": {
      "python": "class Solution:\n    def shortestPathBinaryMatrix(self, grid):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int shortestPathBinaryMatrix(int[][] grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int shortestPathBinaryMatrix(vector<vector<int>>& grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var shortestPathBinaryMatrix = function(grid) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "0 1\n1 0",
        "expectedOutput": "2"
      },
      {
        "input": "0 0 0\n1 1 0\n1 1 0",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 170,
    "id": "is-graph-bipartite",
    "title": "Is Graph Bipartite?",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Determine whether an undirected graph can be divided into two groups so that every edge connects nodes from different groups.",
    "examples": [
      {
        "input": "graph = [[1,2,3],[0,2],[0,1,3],[0,2]]",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= graph.length <= 100",
      "The graph is undirected."
    ],
    "starterCode": {
      "python": "class Solution:\n    def isBipartite(self, graph):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isBipartite(int[][] graph) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isBipartite(vector<vector<int>>& graph) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isBipartite = function(graph) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3\n0 2\n0 1 3\n0 2",
        "expectedOutput": "false"
      },
      {
        "input": "1 3\n0 2\n1 3\n0 2",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "problemNumber": 171,
    "id": "count-connected-components",
    "title": "Number of Connected Components in an Undirected Graph",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given n nodes and undirected edges, return the number of connected components in the graph.",
    "examples": [
      {
        "input": "n = 5, edges = [[0,1],[1,2],[3,4]]",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= n <= 2000",
      "0 <= edges.length <= 5000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def countComponents(self, n, edges):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int countComponents(int n, int[][] edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int countComponents(int n, vector<vector<int>>& edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var countComponents = function(n, edges) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "5\n0 1\n1 2\n3 4",
        "expectedOutput": "2"
      },
      {
        "input": "5\n0 1\n1 2\n2 3\n3 4",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 172,
    "id": "find-eventual-safe-states",
    "title": "Find Eventual Safe States",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "A node is safe if every possible path starting from it eventually reaches a terminal node. Return all safe nodes in ascending order.",
    "examples": [
      {
        "input": "graph = [[1,2],[2,3],[5],[0],[5],[],[]]",
        "output": "[2,4,5,6]"
      }
    ],
    "constraints": [
      "1 <= graph.length <= 10^4",
      "The graph is directed."
    ],
    "starterCode": {
      "python": "class Solution:\n    def eventualSafeNodes(self, graph):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> eventualSafeNodes(int[][] graph) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> eventualSafeNodes(vector<vector<int>>& graph) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var eventualSafeNodes = function(graph) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2\n2 3\n5\n0\n5\n\n",
        "expectedOutput": "[2, 4, 5, 6]"
      }
    ]
  },
  {
    "problemNumber": 173,
    "id": "minimum-spanning-tree",
    "title": "Minimum Spanning Tree Cost",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given a connected weighted undirected graph, return the minimum total edge weight needed to connect every vertex without forming a cycle.",
    "examples": [
      {
        "input": "n = 3, edges = [[0,1,1],[1,2,2],[0,2,3]]",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= n <= 1000",
      "The graph is connected."
    ],
    "starterCode": {
      "python": "class Solution:\n    def minCostConnect(self, n, edges):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minCostConnect(int n, int[][] edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minCostConnect(int n, vector<vector<int>>& edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minCostConnect = function(n, edges) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3\n0 1 1\n1 2 2\n0 2 3",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "problemNumber": 174,
    "id": "flood-fill",
    "title": "Flood Fill",
    "difficulty": "Easy",
    "topic": "Graphs",
    "description": "Given an image represented by a grid, a starting cell and a new colour, recolour the connected region of the starting cell.",
    "examples": [
      {
        "input": "image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2",
        "output": "[[2,2,2],[2,2,0],[2,0,1]]"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 50",
      "1 <= image[i][j] <= 65536"
    ],
    "starterCode": {
      "python": "class Solution:\n    def floodFill(self, image, sr, sc, color):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[][] floodFill(int[][] image, int sr, int sc, int color) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0][0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> floodFill(vector<vector<int>>& image, int sr, int sc, int color) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var floodFill = function(image, sr, sc, color) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 1 1\n1 1 0\n1 0 1\n1 1 2",
        "expectedOutput": "[[2, 2, 2], [2, 2, 0], [2, 0, 1]]"
      }
    ]
  },
  {
    "problemNumber": 175,
    "id": "surrounded-regions-variation",
    "title": "Count Enclosed Regions",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given a binary grid, count the groups of land cells that are completely enclosed by water and do not touch the grid boundary.",
    "examples": [
      {
        "input": "grid = [[0,0,0,0],[0,1,1,0],[0,0,0,0]]",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 100",
      "Grid contains only 0 and 1."
    ],
    "starterCode": {
      "python": "class Solution:\n    def countEnclosedRegions(self, grid):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int countEnclosedRegions(int[][] grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int countEnclosedRegions(vector<vector<int>>& grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var countEnclosedRegions = function(grid) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "0 0 0 0\n0 1 1 0\n0 0 0 0",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 176,
    "id": "first-occurrence",
    "title": "First Occurrence in a Sorted Array",
    "difficulty": "Easy",
    "topic": "Binary Search",
    "description": "Given a sorted array and a target, return the index of its first occurrence. Return -1 if it is absent.",
    "examples": [
      {
        "input": "1 2 2 2 4\n2",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000",
      "-10^9 <= array[i], target <= 10^9"
    ],
    "starterCode": {
      "python": "class Solution:\n    def firstOccurrence(self, nums, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int firstOccurrence(int[] nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int firstOccurrence(vector<int> nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var firstOccurrence = function(nums, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 2 2 4\n2",
        "expectedOutput": "1"
      },
      {
        "input": "1 3 5 7\n4",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 177,
    "id": "last-occurrence",
    "title": "Last Occurrence in a Sorted Array",
    "difficulty": "Easy",
    "topic": "Binary Search",
    "description": "Find the index of the last occurrence of a target in a sorted array. Return -1 if it does not exist.",
    "examples": [
      {
        "input": "1 2 2 2 4\n2",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def lastOccurrence(self, nums, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int lastOccurrence(int[] nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int lastOccurrence(vector<int> nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var lastOccurrence = function(nums, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 2 2 4\n2",
        "expectedOutput": "3"
      },
      {
        "input": "1 3 5 7\n6",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 178,
    "id": "count-target-occurrences",
    "title": "Count Target Occurrences",
    "difficulty": "Easy",
    "topic": "Binary Search",
    "description": "Count how many times a target appears in a sorted array. Aim for logarithmic time.",
    "examples": [
      {
        "input": "1 2 2 2 4\n2",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def countOccurrences(self, nums, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int countOccurrences(int[] nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int countOccurrences(vector<int> nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var countOccurrences = function(nums, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 2 2 4\n2",
        "expectedOutput": "3"
      },
      {
        "input": "1 3 5 7\n5",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 179,
    "id": "search-insert-position-p179",
    "title": "Search Insert Position",
    "difficulty": "Easy",
    "topic": "Binary Search",
    "description": "Return the index where a target is found in a sorted array, or where it should be inserted to preserve sorted order.",
    "examples": [
      {
        "input": "1 3 5 6\n2",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def searchInsert(self, nums, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int searchInsert(int[] nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int searchInsert(vector<int> nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var searchInsert = function(nums, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 3 5 6\n2",
        "expectedOutput": "1"
      },
      {
        "input": "1 3 5 6\n7",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 180,
    "id": "integer-square-root",
    "title": "Integer Square Root",
    "difficulty": "Easy",
    "topic": "Binary Search",
    "description": "Return the greatest integer whose square is less than or equal to a non-negative integer n.",
    "examples": [
      {
        "input": "17",
        "output": "4"
      }
    ],
    "constraints": [
      "0 <= n <= 2147483647"
    ],
    "starterCode": {
      "python": "class Solution:\n    def integerSqrt(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int integerSqrt(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int integerSqrt(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var integerSqrt = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "17",
        "expectedOutput": "4"
      },
      {
        "input": "25",
        "expectedOutput": "5"
      },
      {
        "input": "0",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 181,
    "id": "peak-element-p181",
    "title": "Find a Peak Element",
    "difficulty": "Medium",
    "topic": "Binary Search",
    "description": "Find an index whose value is greater than its existing neighbours. You may return any valid peak index.",
    "examples": [
      {
        "input": "1 2 3 1",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000",
      "Adjacent values are different"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findPeakElement(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int findPeakElement(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findPeakElement(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var findPeakElement = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 1",
        "expectedOutput": "2"
      },
      {
        "input": "1 2 1 3 5 6 4",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "problemNumber": 182,
    "id": "minimum-in-rotated-array",
    "title": "Minimum in Rotated Sorted Array",
    "difficulty": "Medium",
    "topic": "Binary Search",
    "description": "Find the smallest element in a rotated sorted array containing distinct values.",
    "examples": [
      {
        "input": "4 5 6 7 0 1 2",
        "output": "0"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findMinimum(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int findMinimum(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findMinimum(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var findMinimum = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "4 5 6 7 0 1 2",
        "expectedOutput": "0"
      },
      {
        "input": "3 4 5 1 2",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 183,
    "id": "search-rotated-array-p183",
    "title": "Search in a Rotated Sorted Array",
    "difficulty": "Medium",
    "topic": "Binary Search",
    "description": "Search for a target in a rotated sorted array of distinct integers and return its index, or -1.",
    "examples": [
      {
        "input": "4 5 6 7 0 1 2\n0",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def searchRotated(self, nums, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int searchRotated(int[] nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int searchRotated(vector<int> nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var searchRotated = function(nums, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "4 5 6 7 0 1 2\n0",
        "expectedOutput": "4"
      },
      {
        "input": "4 5 6 7 0 1 2\n3",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 184,
    "id": "search-two-dimensional-matrix",
    "title": "Search a Sorted Matrix",
    "difficulty": "Medium",
    "topic": "Binary Search",
    "description": "A matrix is sorted row-wise and each row starts after the previous row ends. Determine whether target exists. Input gives rows, columns, matrix values, then target.",
    "examples": [
      {
        "input": "3 4\n1 3 5 7\n10 11 16 20\n23 30 34 60\n3",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def searchMatrix(self, matrix, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean searchMatrix(int[][] matrix, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool searchMatrix(vector<vector<int>> matrix, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var searchMatrix = function(matrix, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "3 4\n1 3 5 7\n10 11 16 20\n23 30 34 60\n3",
        "expectedOutput": "true"
      },
      {
        "input": "2 2\n1 2\n4 5\n3",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 185,
    "id": "koko-eating-speed",
    "title": "Minimum Eating Speed",
    "difficulty": "Medium",
    "topic": "Binary Search",
    "description": "Given piles of items and a deadline h, find the minimum constant number eaten per hour to finish all piles within h hours.",
    "examples": [
      {
        "input": "3 6 7 11\n8",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= piles.length <= 100000",
      "piles[i] >= 1"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minEatingSpeed(self, piles, h):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minEatingSpeed(int[] piles, int h) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minEatingSpeed(vector<int> piles, int h) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minEatingSpeed = function(piles, h) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 6 7 11\n8",
        "expectedOutput": "4"
      },
      {
        "input": "30 11 23 4 20\n5",
        "expectedOutput": "30"
      }
    ]
  },
  {
    "problemNumber": 186,
    "id": "capacity-to-ship-packages",
    "title": "Ship Packages Within D Days",
    "difficulty": "Medium",
    "topic": "Binary Search",
    "description": "Find the smallest ship capacity that can deliver packages in their given order within d days.",
    "examples": [
      {
        "input": "1 2 3 4 5 6 7 8 9 10\n5",
        "output": "15"
      }
    ],
    "constraints": [
      "1 <= weights.length <= 50000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def shipWithinDays(self, weights, days):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int shipWithinDays(int[] weights, int days) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int shipWithinDays(vector<int> weights, int days) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var shipWithinDays = function(weights, days) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4 5 6 7 8 9 10\n5",
        "expectedOutput": "15"
      },
      {
        "input": "3 2 2 4 1 4\n3",
        "expectedOutput": "6"
      }
    ]
  },
  {
    "problemNumber": 187,
    "id": "median-two-sorted-arrays",
    "title": "Median of Two Sorted Arrays",
    "difficulty": "Hard",
    "topic": "Binary Search",
    "description": "Find the median of two sorted arrays. The combined array is guaranteed to be non-empty.",
    "examples": [
      {
        "input": "1 3\n2 4",
        "output": "2.5"
      }
    ],
    "constraints": [
      "1 <= combined length <= 200000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findMedianSortedArrays(self, a, b):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0.0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public double findMedianSortedArrays(int[] a, int[] b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0.0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    double findMedianSortedArrays(vector<int> a, vector<int> b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0.0;\n    }\n};\n",
      "javascript": "var findMedianSortedArrays = function(a, b) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 3\n2 4",
        "expectedOutput": "2.5"
      },
      {
        "input": "1 2\n3",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 188,
    "id": "aggressive-placement",
    "title": "Maximize Minimum Placement Distance",
    "difficulty": "Hard",
    "topic": "Binary Search",
    "description": "Place k items in given sorted positions so that the minimum distance between any two placed items is as large as possible.",
    "examples": [
      {
        "input": "1 2 8 4 9\n3",
        "output": "3"
      }
    ],
    "constraints": [
      "2 <= positions.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxMinDistance(self, positions, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxMinDistance(int[] positions, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxMinDistance(vector<int> positions, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxMinDistance = function(positions, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 8 4 9\n3",
        "expectedOutput": "3"
      },
      {
        "input": "1 2 4 8 9\n3",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "problemNumber": 189,
    "id": "sort-colors-p189",
    "title": "Sort Three Categories",
    "difficulty": "Medium",
    "topic": "Sorting & Searching",
    "description": "Sort an array containing only 0, 1 and 2 in-place, without using a general-purpose sorting function.",
    "examples": [
      {
        "input": "2 0 2 1 1 0",
        "output": "0 0 1 1 2 2"
      }
    ],
    "constraints": [
      "1 <= array.length <= 30000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def sortColors(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] sortColors(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> sortColors(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var sortColors = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "2 0 2 1 1 0",
        "expectedOutput": "0 0 1 1 2 2"
      },
      {
        "input": "2 0 1",
        "expectedOutput": "0 1 2"
      }
    ]
  },
  {
    "problemNumber": 190,
    "id": "merge-sorted-arrays",
    "title": "Merge Two Sorted Arrays",
    "difficulty": "Easy",
    "topic": "Sorting & Searching",
    "description": "Merge two sorted arrays into one sorted array.",
    "examples": [
      {
        "input": "1 3 5\n2 4 6",
        "output": "1 2 3 4 5 6"
      }
    ],
    "constraints": [
      "Both arrays are sorted in non-decreasing order"
    ],
    "starterCode": {
      "python": "class Solution:\n    def mergeSortedArrays(self, a, b):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] mergeSortedArrays(int[] a, int[] b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> mergeSortedArrays(vector<int> a, vector<int> b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var mergeSortedArrays = function(a, b) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 3 5\n2 4 6",
        "expectedOutput": "1 2 3 4 5 6"
      },
      {
        "input": "1 2\n",
        "expectedOutput": "1 2"
      }
    ]
  },
  {
    "problemNumber": 191,
    "id": "insertion-sort",
    "title": "Implement Insertion Sort",
    "difficulty": "Easy",
    "topic": "Sorting & Searching",
    "description": "Sort an integer array in ascending order using insertion sort.",
    "examples": [
      {
        "input": "5 2 4 6 1 3",
        "output": "1 2 3 4 5 6"
      }
    ],
    "constraints": [
      "1 <= array.length <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def insertionSort(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] insertionSort(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> insertionSort(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var insertionSort = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "5 2 4 6 1 3",
        "expectedOutput": "1 2 3 4 5 6"
      },
      {
        "input": "3 2 1",
        "expectedOutput": "1 2 3"
      }
    ]
  },
  {
    "problemNumber": 192,
    "id": "merge-sort",
    "title": "Implement Merge Sort",
    "difficulty": "Medium",
    "topic": "Sorting & Searching",
    "description": "Sort an integer array in ascending order using the merge sort algorithm.",
    "examples": [
      {
        "input": "8 3 5 1 9 2",
        "output": "1 2 3 5 8 9"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def mergeSort(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] mergeSort(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> mergeSort(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var mergeSort = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "8 3 5 1 9 2",
        "expectedOutput": "1 2 3 5 8 9"
      },
      {
        "input": "4 4 1 2",
        "expectedOutput": "1 2 4 4"
      }
    ]
  },
  {
    "problemNumber": 193,
    "id": "quick-sort",
    "title": "Implement Quick Sort",
    "difficulty": "Medium",
    "topic": "Sorting & Searching",
    "description": "Sort an integer array using quick sort. Duplicate values may appear.",
    "examples": [
      {
        "input": "9 4 7 3 10 5",
        "output": "3 4 5 7 9 10"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def quickSort(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] quickSort(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> quickSort(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var quickSort = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "9 4 7 3 10 5",
        "expectedOutput": "3 4 5 7 9 10"
      },
      {
        "input": "3 3 2 1",
        "expectedOutput": "1 2 3 3"
      }
    ]
  },
  {
    "problemNumber": 194,
    "id": "largest-number",
    "title": "Arrange Numbers to Form the Largest Value",
    "difficulty": "Medium",
    "topic": "Sorting & Searching",
    "description": "Reorder non-negative integers so their concatenation forms the largest possible number. Return the result as a string.",
    "examples": [
      {
        "input": "3 30 34 5 9",
        "output": "9534330"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def largestNumber(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String largestNumber(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string largestNumber(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var largestNumber = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "3 30 34 5 9",
        "expectedOutput": "9534330"
      },
      {
        "input": "10 2",
        "expectedOutput": "210"
      }
    ]
  },
  {
    "problemNumber": 195,
    "id": "meeting-rooms-p195",
    "title": "Can Attend All Meetings",
    "difficulty": "Easy",
    "topic": "Sorting & Searching",
    "description": "Given meeting start and end times, determine whether a person can attend every meeting. Input contains start-end pairs.",
    "examples": [
      {
        "input": "0 10\n10 20\n20 30",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= meetings.length <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def canAttendMeetings(self, meetings):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean canAttendMeetings(int[][] meetings) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool canAttendMeetings(vector<vector<int>> meetings) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var canAttendMeetings = function(meetings) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "0 10\n10 20\n20 30",
        "expectedOutput": "true"
      },
      {
        "input": "0 10\n5 15",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 196,
    "id": "minimum-meeting-rooms",
    "title": "Minimum Meeting Rooms",
    "difficulty": "Medium",
    "topic": "Sorting & Searching",
    "description": "Find the minimum number of rooms required so that no overlapping meetings share a room.",
    "examples": [
      {
        "input": "0 30\n5 10\n15 20",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= meetings.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minMeetingRooms(self, meetings):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minMeetingRooms(int[][] meetings) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minMeetingRooms(vector<vector<int>> meetings) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minMeetingRooms = function(meetings) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "0 30\n5 10\n15 20",
        "expectedOutput": "2"
      },
      {
        "input": "7 10\n2 4",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 197,
    "id": "maximum-gap",
    "title": "Maximum Gap Between Sorted Neighbours",
    "difficulty": "Hard",
    "topic": "Sorting & Searching",
    "description": "Return the largest difference between adjacent elements after sorting the array. Return zero for fewer than two elements.",
    "examples": [
      {
        "input": "3 6 9 1",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maximumGap(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maximumGap(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maximumGap(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maximumGap = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 6 9 1",
        "expectedOutput": "3"
      },
      {
        "input": "10",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 198,
    "id": "counting-sort",
    "title": "Implement Counting Sort",
    "difficulty": "Easy",
    "topic": "Sorting & Searching",
    "description": "Sort an array of non-negative integers using counting sort.",
    "examples": [
      {
        "input": "4 2 2 8 3 3 1",
        "output": "1 2 2 3 3 4 8"
      }
    ],
    "constraints": [
      "0 <= array[i] <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def countingSort(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] countingSort(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> countingSort(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var countingSort = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "4 2 2 8 3 3 1",
        "expectedOutput": "1 2 2 3 3 4 8"
      },
      {
        "input": "0 0 2 1",
        "expectedOutput": "0 0 1 2"
      }
    ]
  },
  {
    "problemNumber": 199,
    "id": "kth-smallest-element",
    "title": "Kth Smallest Element",
    "difficulty": "Medium",
    "topic": "Sorting & Searching",
    "description": "Return the kth smallest element in an unsorted array. k is one-based.",
    "examples": [
      {
        "input": "7 10 4 3 20 15\n3",
        "output": "7"
      }
    ],
    "constraints": [
      "1 <= k <= array.length"
    ],
    "starterCode": {
      "python": "class Solution:\n    def kthSmallest(self, nums, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int kthSmallest(int[] nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int kthSmallest(vector<int> nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var kthSmallest = function(nums, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "7 10 4 3 20 15\n3",
        "expectedOutput": "7"
      },
      {
        "input": "1 2 3 4 5\n1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 200,
    "id": "inversion-count",
    "title": "Count Array Inversions",
    "difficulty": "Hard",
    "topic": "Sorting & Searching",
    "description": "Count pairs (i, j) where i is before j but nums[i] is greater than nums[j].",
    "examples": [
      {
        "input": "2 4 1 3 5",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def countInversions(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public long countInversions(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0L;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    long long countInversions(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var countInversions = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "2 4 1 3 5",
        "expectedOutput": "3"
      },
      {
        "input": "5 4 3 2 1",
        "expectedOutput": "10"
      }
    ]
  },
  {
    "problemNumber": 201,
    "id": "assign-cookies-p201",
    "title": "Assign Cookies",
    "difficulty": "Easy",
    "topic": "Greedy",
    "description": "Each child has a minimum cookie size they require. Assign at most one cookie per child and maximize the number of satisfied children.",
    "examples": [
      {
        "input": "1 2 3\n1 1",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= children.length, cookies.length <= 30000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findContentChildren(self, greed, cookies):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int findContentChildren(int[] greed, int[] cookies) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findContentChildren(vector<int> greed, vector<int> cookies) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var findContentChildren = function(greed, cookies) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3\n1 1",
        "expectedOutput": "1"
      },
      {
        "input": "1 2\n1 2 3",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 202,
    "id": "lemonade-change",
    "title": "Lemonade Stand Change",
    "difficulty": "Easy",
    "topic": "Greedy",
    "description": "Customers pay with 5, 10 or 20 unit notes. Each lemonade costs 5. Determine whether correct change can be given to every customer in order.",
    "examples": [
      {
        "input": "5 5 5 10 20",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= bills.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def lemonadeChange(self, bills):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean lemonadeChange(int[] bills) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool lemonadeChange(vector<int> bills) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var lemonadeChange = function(bills) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "5 5 5 10 20",
        "expectedOutput": "true"
      },
      {
        "input": "5 5 10 10 20",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 203,
    "id": "jump-game-p203",
    "title": "Can Reach the Last Index",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Each array value is the maximum jump length from that position. Determine whether the final index is reachable.",
    "examples": [
      {
        "input": "2 3 1 1 4",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def canJump(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean canJump(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool canJump(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var canJump = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "2 3 1 1 4",
        "expectedOutput": "true"
      },
      {
        "input": "3 2 1 0 4",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 204,
    "id": "jump-game-minimum-jumps",
    "title": "Minimum Jumps to Reach the End",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Find the minimum number of jumps needed to reach the final index. Each value gives the maximum jump distance.",
    "examples": [
      {
        "input": "2 3 1 1 4",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000",
      "The end is reachable"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minJumps(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minJumps(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minJumps(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minJumps = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 3 1 1 4",
        "expectedOutput": "2"
      },
      {
        "input": "2 3 0 1 4",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 205,
    "id": "gas-station-p205",
    "title": "Complete the Circular Route",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Given fuel available and fuel cost at each station, return the starting station index that allows one full circuit, or -1.",
    "examples": [
      {
        "input": "1 2 3 4 5\n3 4 5 1 2",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= station count <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def canCompleteCircuit(self, gas, cost):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int canCompleteCircuit(int[] gas, int[] cost) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int canCompleteCircuit(vector<int> gas, vector<int> cost) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var canCompleteCircuit = function(gas, cost) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4 5\n3 4 5 1 2",
        "expectedOutput": "3"
      },
      {
        "input": "2 3 4\n3 4 3",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 206,
    "id": "candy-distribution",
    "title": "Candy Distribution",
    "difficulty": "Hard",
    "topic": "Greedy",
    "description": "Give each child at least one candy. A child with a higher rating than an adjacent child must receive more candies. Return the minimum total.",
    "examples": [
      {
        "input": "1 0 2",
        "output": "5"
      }
    ],
    "constraints": [
      "1 <= ratings.length <= 20000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def candy(self, ratings):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int candy(int[] ratings) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int candy(vector<int> ratings) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var candy = function(ratings) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 0 2",
        "expectedOutput": "5"
      },
      {
        "input": "1 2 2",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 207,
    "id": "activity-selection-p207",
    "title": "Select Maximum Non-Overlapping Activities",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Choose the maximum number of activities that do not overlap. Each line contains a start and finish time.",
    "examples": [
      {
        "input": "1 2\n3 4\n0 6\n5 7\n8 9\n5 9",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= activities.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxActivities(self, activities):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxActivities(int[][] activities) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxActivities(vector<vector<int>> activities) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxActivities = function(activities) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2\n3 4\n0 6\n5 7\n8 9\n5 9",
        "expectedOutput": "4"
      },
      {
        "input": "1 3\n2 4\n3 5",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 208,
    "id": "fractional-knapsack",
    "title": "Fractional Knapsack",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Choose whole or fractional portions of items to maximize value under a weight capacity. Each line contains value and weight.",
    "examples": [
      {
        "input": "60 10\n100 20\n120 30\n50",
        "output": "240.00"
      }
    ],
    "constraints": [
      "1 <= item count <= 10000",
      "Weights are positive"
    ],
    "starterCode": {
      "python": "class Solution:\n    def fractionalKnapsack(self, items, capacity):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0.0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public double fractionalKnapsack(int[][] items, int capacity) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0.0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    double fractionalKnapsack(vector<vector<int>> items, int capacity) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0.0;\n    }\n};\n",
      "javascript": "var fractionalKnapsack = function(items, capacity) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "60 10\n100 20\n120 30\n50",
        "expectedOutput": "240.00"
      }
    ]
  },
  {
    "problemNumber": 209,
    "id": "minimum-platforms",
    "title": "Minimum Railway Platforms",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Given train arrival and departure times, find the minimum platforms required so no train waits. Each line contains arrival and departure.",
    "examples": [
      {
        "input": "900 910\n940 1200\n950 1120\n1100 1130\n1500 1900\n1800 2000",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= trains.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minPlatforms(self, trains):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minPlatforms(int[][] trains) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minPlatforms(vector<vector<int>> trains) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minPlatforms = function(trains) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "900 910\n940 1200\n950 1120\n1100 1130\n1500 1900\n1800 2000",
        "expectedOutput": "3"
      },
      {
        "input": "900 1000\n1000 1100",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 210,
    "id": "minimum-coins-greedy",
    "title": "Minimum Coins for a Value",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Given coin denominations and a target amount, find the minimum number of coins needed. Assume a solution exists.",
    "examples": [
      {
        "input": "1 2 5\n11",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= denominations.length <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minCoins(self, coins, amount):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minCoins(int[] coins, int amount) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minCoins(vector<int> coins, int amount) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minCoins = function(coins, amount) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 5\n11",
        "expectedOutput": "3"
      },
      {
        "input": "1 5 10 25\n30",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 211,
    "id": "generate-parentheses-p211",
    "title": "Generate Balanced Parentheses",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Generate every valid sequence containing n pairs of opening and closing parentheses.",
    "examples": [
      {
        "input": "3",
        "output": "((())) (()()) (())() ()(()) ()()()"
      }
    ],
    "constraints": [
      "1 <= n <= 8"
    ],
    "starterCode": {
      "python": "class Solution:\n    def generateParentheses(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<String> generateParentheses(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<string> generateParentheses(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var generateParentheses = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "2",
        "expectedOutput": "(()) ()()"
      },
      {
        "input": "1",
        "expectedOutput": "()"
      }
    ]
  },
  {
    "problemNumber": 212,
    "id": "subsets-p212",
    "title": "Generate All Subsets",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Return all possible subsets of an array of distinct integers. Output each subset in sorted order.",
    "examples": [
      {
        "input": "1 2 3",
        "output": "[] [1] [2] [1,2] [3] [1,3] [2,3] [1,2,3]"
      }
    ],
    "constraints": [
      "0 <= array.length <= 10"
    ],
    "starterCode": {
      "python": "class Solution:\n    def subsets(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> subsets(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> subsets(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var subsets = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2",
        "expectedOutput": "[] [1] [2] [1,2]"
      }
    ]
  },
  {
    "problemNumber": 213,
    "id": "subsets-with-duplicates",
    "title": "Subsets with Duplicate Values",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Return every distinct subset of an array that may contain duplicates. Do not return duplicate subsets.",
    "examples": [
      {
        "input": "1 2 2",
        "output": "[] [1] [2] [1,2] [2,2] [1,2,2]"
      }
    ],
    "constraints": [
      "1 <= array.length <= 10"
    ],
    "starterCode": {
      "python": "class Solution:\n    def subsetsWithDup(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> subsetsWithDup(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> subsetsWithDup(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var subsetsWithDup = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 2",
        "expectedOutput": "[] [1] [2] [1,2] [2,2] [1,2,2]"
      }
    ]
  },
  {
    "problemNumber": 214,
    "id": "permutations-p214",
    "title": "Generate All Permutations",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Return all possible orderings of an array of distinct integers.",
    "examples": [
      {
        "input": "1 2 3",
        "output": "[1,2,3] [1,3,2] [2,1,3] [2,3,1] [3,1,2] [3,2,1]"
      }
    ],
    "constraints": [
      "1 <= array.length <= 8"
    ],
    "starterCode": {
      "python": "class Solution:\n    def permute(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> permute(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> permute(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var permute = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2",
        "expectedOutput": "[1,2] [2,1]"
      }
    ]
  },
  {
    "problemNumber": 215,
    "id": "combination-sum-p215",
    "title": "Combination Sum",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Find unique combinations of candidate numbers that add up to a target. A candidate may be used multiple times.",
    "examples": [
      {
        "input": "2 3 6 7\n7",
        "output": "[2,2,3] [7]"
      }
    ],
    "constraints": [
      "1 <= candidates.length <= 30",
      "All candidates are positive"
    ],
    "starterCode": {
      "python": "class Solution:\n    def combinationSum(self, candidates, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> combinationSum(int[] candidates, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> combinationSum(vector<int> candidates, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var combinationSum = function(candidates, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "2 3 6 7\n7",
        "expectedOutput": "[2,2,3] [7]"
      }
    ]
  },
  {
    "problemNumber": 216,
    "id": "combination-sum-unique",
    "title": "Combination Sum Without Reuse",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Find unique combinations that sum to a target. Each array element can be used at most once.",
    "examples": [
      {
        "input": "10 1 2 7 6 1 5\n8",
        "output": "[1,1,6] [1,2,5] [1,7] [2,6]"
      }
    ],
    "constraints": [
      "1 <= array.length <= 30"
    ],
    "starterCode": {
      "python": "class Solution:\n    def combinationSum2(self, candidates, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> combinationSum2(int[] candidates, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> combinationSum2(vector<int> candidates, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var combinationSum2 = function(candidates, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "10 1 2 7 6 1 5\n8",
        "expectedOutput": "[1,1,6] [1,2,5] [1,7] [2,6]"
      }
    ]
  },
  {
    "problemNumber": 217,
    "id": "letter-combinations-phone-p217",
    "title": "Phone Keypad Letter Combinations",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Given digits from 2 to 9, generate all letter combinations represented by those digits.",
    "examples": [
      {
        "input": "23",
        "output": "ad ae af bd be bf cd ce cf"
      }
    ],
    "constraints": [
      "0 <= digits.length <= 4"
    ],
    "starterCode": {
      "python": "class Solution:\n    def letterCombinations(self, digits):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<String> letterCombinations(String digits) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<string> letterCombinations(string digits) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var letterCombinations = function(digits) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "23",
        "expectedOutput": "ad ae af bd be bf cd ce cf"
      },
      {
        "input": "2",
        "expectedOutput": "a b c"
      }
    ]
  },
  {
    "problemNumber": 218,
    "id": "word-search-grid",
    "title": "Find a Word in a Character Grid",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Determine whether a word can be formed by adjacent horizontal or vertical cells. A cell cannot be reused in one path.",
    "examples": [
      {
        "input": "3 4\nA B C E\nS F C S\nA D E E\nABCCED",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 6"
    ],
    "starterCode": {
      "python": "class Solution:\n    def exist(self, board, word):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean exist(char[][] board, String word) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool exist(vector<vector<char>> board, string word) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var exist = function(board, word) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "3 4\nA B C E\nS F C S\nA D E E\nABCCED",
        "expectedOutput": "true"
      },
      {
        "input": "3 4\nA B C E\nS F C S\nA D E E\nABCB",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 219,
    "id": "n-queens-count",
    "title": "Count N-Queens Solutions",
    "difficulty": "Hard",
    "topic": "Backtracking",
    "description": "Count the distinct ways to place n queens on an n by n chessboard so that no two queens attack each other.",
    "examples": [
      {
        "input": "4",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= n <= 14"
    ],
    "starterCode": {
      "python": "class Solution:\n    def totalNQueens(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int totalNQueens(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int totalNQueens(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var totalNQueens = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "4",
        "expectedOutput": "2"
      },
      {
        "input": "1",
        "expectedOutput": "1"
      },
      {
        "input": "2",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 220,
    "id": "solve-sudoku",
    "title": "Solve a Sudoku Board",
    "difficulty": "Hard",
    "topic": "Backtracking",
    "description": "Fill the empty cells of a valid 9x9 Sudoku board so every row, column and 3x3 box contains digits 1 through 9 exactly once. Use 0 for empty cells.",
    "examples": [
      {
        "input": "9 rows of 9 integers",
        "output": "Solved 9x9 grid"
      }
    ],
    "constraints": [
      "Board is 9x9",
      "A valid solution exists"
    ],
    "starterCode": {
      "python": "class Solution:\n    def solveSudoku(self, board):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public void solveSudoku(char[][] board) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void solveSudoku(vector<vector<char>>& board) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n};\n",
      "javascript": "var solveSudoku = function(board) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Modify the input in-place.\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 221,
    "id": "palindrome-partitioning-p221",
    "title": "Palindrome Partitioning",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Split a string into substrings so every substring is a palindrome. Return all valid partitions.",
    "examples": [
      {
        "input": "aab",
        "output": "[a,a,b] [aa,b]"
      }
    ],
    "constraints": [
      "1 <= string.length <= 16"
    ],
    "starterCode": {
      "python": "class Solution:\n    def partition(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<String>> partition(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<string>> partition(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var partition = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "aab",
        "expectedOutput": "[a,a,b] [aa,b]"
      },
      {
        "input": "a",
        "expectedOutput": "[a]"
      }
    ]
  },
  {
    "problemNumber": 222,
    "id": "restore-ip-addresses-p222",
    "title": "Restore Valid IP Addresses",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Insert three dots into a digit string to create every valid IPv4 address while preserving digit order.",
    "examples": [
      {
        "input": "25525511135",
        "output": "255.255.11.135 255.255.111.35"
      }
    ],
    "constraints": [
      "4 <= string.length <= 12"
    ],
    "starterCode": {
      "python": "class Solution:\n    def restoreIpAddresses(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<String> restoreIpAddresses(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<string> restoreIpAddresses(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var restoreIpAddresses = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "25525511135",
        "expectedOutput": "255.255.11.135 255.255.111.35"
      }
    ]
  },
  {
    "problemNumber": 223,
    "id": "combination-sum-count",
    "title": "Count Target Combinations",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Count the combinations of positive candidate values that sum to a target. Each candidate can be chosen repeatedly; order does not matter.",
    "examples": [
      {
        "input": "1 2 3\n4",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= target <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def combinationSumCount(self, nums, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int combinationSumCount(int[] nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int combinationSumCount(vector<int> nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var combinationSumCount = function(nums, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3\n4",
        "expectedOutput": "4"
      },
      {
        "input": "2 5\n5",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 224,
    "id": "unique-paths-backtracking",
    "title": "Count Paths Through a Grid",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "Count paths from the top-left to bottom-right of an m by n grid when movement is restricted to right or down.",
    "examples": [
      {
        "input": "3 7",
        "output": "28"
      }
    ],
    "constraints": [
      "1 <= m, n <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def uniquePaths(self, m, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int uniquePaths(int m, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int uniquePaths(int m, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var uniquePaths = function(m, n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 7",
        "expectedOutput": "28"
      },
      {
        "input": "3 2",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "problemNumber": 225,
    "id": "rat-in-maze",
    "title": "Find Paths Through a Maze",
    "difficulty": "Medium",
    "topic": "Backtracking",
    "description": "A square grid contains 1 for open cells and 0 for blocked cells. Return all paths from the top-left to bottom-right using up, down, left and right without revisiting a cell.",
    "examples": [
      {
        "input": "2\n1 1\n1 1",
        "output": "DR RD"
      }
    ],
    "constraints": [
      "1 <= grid size <= 10"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findMazePaths(self, maze):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<String> findMazePaths(int[][] maze) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<string> findMazePaths(vector<vector<int>> maze) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var findMazePaths = function(maze) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "2\n1 1\n1 1",
        "expectedOutput": "DR RD"
      }
    ]
  },
  {
    "problemNumber": 226,
    "id": "climbing-stairs-p226",
    "title": "Ways to Climb Stairs",
    "difficulty": "Easy",
    "topic": "Dynamic Programming",
    "description": "You can climb either one or two steps at a time. Find the number of distinct ways to reach step n.",
    "examples": [
      {
        "input": "5",
        "output": "8"
      }
    ],
    "constraints": [
      "1 <= n <= 45"
    ],
    "starterCode": {
      "python": "class Solution:\n    def climbStairs(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int climbStairs(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int climbStairs(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var climbStairs = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "5",
        "expectedOutput": "8"
      },
      {
        "input": "2",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 227,
    "id": "house-robber-p227",
    "title": "Maximum Non-Adjacent Sum",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Choose non-adjacent values from an array to maximize the sum. Return zero for an empty array.",
    "examples": [
      {
        "input": "2 7 9 3 1",
        "output": "12"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def rob(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int rob(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int rob(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var rob = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 7 9 3 1",
        "expectedOutput": "12"
      },
      {
        "input": "2 1 1 2",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 228,
    "id": "house-robber-circular",
    "title": "Rob Houses in a Circle",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Houses are arranged in a circle, so the first and last cannot both be robbed. Find the maximum amount.",
    "examples": [
      {
        "input": "2 3 2",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def robCircular(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int robCircular(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int robCircular(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var robCircular = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 3 2",
        "expectedOutput": "3"
      },
      {
        "input": "1 2 3 1",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 229,
    "id": "min-cost-climbing-stairs",
    "title": "Minimum Stair Climbing Cost",
    "difficulty": "Easy",
    "topic": "Dynamic Programming",
    "description": "Each stair has a cost. You may start at index 0 or 1 and climb one or two steps. Find the minimum cost to reach beyond the final stair.",
    "examples": [
      {
        "input": "10 15 20",
        "output": "15"
      }
    ],
    "constraints": [
      "2 <= cost.length <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minCostClimbingStairs(self, cost):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minCostClimbingStairs(int[] cost) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minCostClimbingStairs(vector<int> cost) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minCostClimbingStairs = function(cost) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "10 15 20",
        "expectedOutput": "15"
      },
      {
        "input": "1 100 1 1 1 100 1 1 100 1",
        "expectedOutput": "6"
      }
    ]
  },
  {
    "problemNumber": 230,
    "id": "coin-change-minimum",
    "title": "Minimum Coins for an Amount",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Given coin denominations and an amount, return the fewest coins needed. Return -1 if the amount cannot be formed.",
    "examples": [
      {
        "input": "1 2 5\n11",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= coins.length <= 12",
      "0 <= amount <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def coinChange(self, coins, amount):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int coinChange(int[] coins, int amount) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int coinChange(vector<int> coins, int amount) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var coinChange = function(coins, amount) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 5\n11",
        "expectedOutput": "3"
      },
      {
        "input": "2\n3",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 231,
    "id": "coin-change-combinations",
    "title": "Count Ways to Make an Amount",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Count the combinations of coins that form the given amount. Each denomination can be used unlimited times.",
    "examples": [
      {
        "input": "1 2 5\n5",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= amount <= 5000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def change(self, amount, coins):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int change(int amount, int[] coins) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int change(int amount, vector<int> coins) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var change = function(amount, coins) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 5\n5",
        "expectedOutput": "4"
      },
      {
        "input": "2\n3",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 232,
    "id": "longest-increasing-subsequence-p232",
    "title": "Longest Increasing Subsequence",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Return the length of the longest strictly increasing subsequence.",
    "examples": [
      {
        "input": "10 9 2 5 3 7 101 18",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= array.length <= 2500"
    ],
    "starterCode": {
      "python": "class Solution:\n    def lengthOfLIS(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int lengthOfLIS(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int lengthOfLIS(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var lengthOfLIS = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "10 9 2 5 3 7 101 18",
        "expectedOutput": "4"
      },
      {
        "input": "0 1 0 3 2 3",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 233,
    "id": "longest-common-subsequence-p233",
    "title": "Longest Common Subsequence",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Given two strings, return the length of their longest common subsequence.",
    "examples": [
      {
        "input": "abcde\nace",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= string lengths <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def longestCommonSubsequence(self, a, b):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int longestCommonSubsequence(String a, String b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int longestCommonSubsequence(string a, string b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var longestCommonSubsequence = function(a, b) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "abcde\nace",
        "expectedOutput": "3"
      },
      {
        "input": "abc\nabc",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "problemNumber": 234,
    "id": "edit-distance-p234",
    "title": "Minimum Edit Operations",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Find the minimum insertions, deletions and substitutions needed to convert one string into another.",
    "examples": [
      {
        "input": "horse\nros",
        "output": "3"
      }
    ],
    "constraints": [
      "0 <= string lengths <= 500"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minDistance(self, a, b):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minDistance(String a, String b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minDistance(string a, string b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minDistance = function(a, b) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "horse\nros",
        "expectedOutput": "3"
      },
      {
        "input": "intention\nexecution",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "problemNumber": 235,
    "id": "word-break-p235",
    "title": "Word Break",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Determine whether a string can be segmented into one or more dictionary words. Input gives the string on the first line and dictionary words on the second.",
    "examples": [
      {
        "input": "leetcode\nleet code",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= string.length <= 300"
    ],
    "starterCode": {
      "python": "class Solution:\n    def wordBreak(self, s, wordDict):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean wordBreak(String s, List<String> wordDict) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool wordBreak(string s, vector<string> wordDict) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var wordBreak = function(s, wordDict) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "leetcode\nleet code",
        "expectedOutput": "true"
      },
      {
        "input": "catsandog\ncats dog sand and cat",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 236,
    "id": "maximum-product-subarray-p236",
    "title": "Maximum Product Subarray",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Find the contiguous subarray with the largest product and return that product.",
    "examples": [
      {
        "input": "2 3 -2 4",
        "output": "6"
      }
    ],
    "constraints": [
      "1 <= array.length <= 20000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxProduct(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxProduct(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxProduct(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxProduct = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 3 -2 4",
        "expectedOutput": "6"
      },
      {
        "input": "-2 0 -1",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 237,
    "id": "maximum-subarray-sum",
    "title": "Maximum Subarray Sum",
    "difficulty": "Easy",
    "topic": "Dynamic Programming",
    "description": "Find the largest possible sum of a non-empty contiguous subarray.",
    "examples": [
      {
        "input": "-2 1 -3 4 -1 2 1 -5 4",
        "output": "6"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxSubArray(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxSubArray(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxSubArray(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxSubArray = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "-2 1 -3 4 -1 2 1 -5 4",
        "expectedOutput": "6"
      },
      {
        "input": "1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 238,
    "id": "unique-paths-obstacles",
    "title": "Grid Paths with Obstacles",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Count paths from the top-left to bottom-right of a grid, moving only right or down. Cells containing 1 are blocked.",
    "examples": [
      {
        "input": "3 3\n0 0 0\n0 1 0\n0 0 0",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def uniquePathsWithObstacles(self, grid):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int uniquePathsWithObstacles(int[][] grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int uniquePathsWithObstacles(vector<vector<int>> grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var uniquePathsWithObstacles = function(grid) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 3\n0 0 0\n0 1 0\n0 0 0",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 239,
    "id": "minimum-path-sum-p239",
    "title": "Minimum Cost Path in a Grid",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Find the minimum sum along a path from the top-left to bottom-right, moving only right or down.",
    "examples": [
      {
        "input": "3 3\n1 3 1\n1 5 1\n4 2 1",
        "output": "7"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 200"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minPathSum(self, grid):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minPathSum(int[][] grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minPathSum(vector<vector<int>> grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minPathSum = function(grid) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 3\n1 3 1\n1 5 1\n4 2 1",
        "expectedOutput": "7"
      }
    ]
  },
  {
    "problemNumber": 240,
    "id": "triangle-minimum-path",
    "title": "Minimum Path Through a Triangle",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Find the minimum path sum from the triangle's top to its bottom. Each move goes to one of the two adjacent values in the next row.",
    "examples": [
      {
        "input": "4\n2\n3 4\n6 5 7\n4 1 8 3",
        "output": "11"
      }
    ],
    "constraints": [
      "1 <= triangle height <= 200"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minimumTotal(self, triangle):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minimumTotal(List<List<Integer>> triangle) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minimumTotal(vector<vector<int>> triangle) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minimumTotal = function(triangle) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "4\n2\n3 4\n6 5 7\n4 1 8 3",
        "expectedOutput": "11"
      }
    ]
  },
  {
    "problemNumber": 241,
    "id": "partition-equal-subset",
    "title": "Equal Subset Partition",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Determine whether the array can be divided into two subsets with equal sums.",
    "examples": [
      {
        "input": "1 5 11 5",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= array.length <= 200"
    ],
    "starterCode": {
      "python": "class Solution:\n    def canPartition(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean canPartition(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool canPartition(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var canPartition = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "1 5 11 5",
        "expectedOutput": "true"
      },
      {
        "input": "1 2 3 5",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 242,
    "id": "target-sum-ways",
    "title": "Count Expressions for a Target",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Place either a plus or minus sign before each array value. Count the expressions that evaluate to target.",
    "examples": [
      {
        "input": "1 1 1 1 1\n3",
        "output": "5"
      }
    ],
    "constraints": [
      "1 <= array.length <= 20"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findTargetSumWays(self, nums, target):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int findTargetSumWays(int[] nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findTargetSumWays(vector<int> nums, int target) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var findTargetSumWays = function(nums, target) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 1 1 1 1\n3",
        "expectedOutput": "5"
      },
      {
        "input": "1\n1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 243,
    "id": "longest-palindromic-subsequence",
    "title": "Longest Palindromic Subsequence",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Return the length of the longest subsequence of a string that reads the same forward and backward.",
    "examples": [
      {
        "input": "bbbab",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= string.length <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def longestPalindromeSubseq(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int longestPalindromeSubseq(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int longestPalindromeSubseq(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var longestPalindromeSubseq = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "bbbab",
        "expectedOutput": "4"
      },
      {
        "input": "cbbd",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 244,
    "id": "palindromic-substrings-count",
    "title": "Count Palindromic Substrings",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Count all non-empty contiguous substrings that are palindromes. Different starting positions count separately.",
    "examples": [
      {
        "input": "aaa",
        "output": "6"
      }
    ],
    "constraints": [
      "1 <= string.length <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def countSubstrings(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int countSubstrings(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int countSubstrings(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var countSubstrings = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "aaa",
        "expectedOutput": "6"
      },
      {
        "input": "abc",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "problemNumber": 245,
    "id": "decode-ways-p245",
    "title": "Decode a Digit Message",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Digits map to letters 1 through 26. Count the number of valid ways to decode the digit string. A leading zero is invalid.",
    "examples": [
      {
        "input": "226",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= string.length <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def numDecodings(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int numDecodings(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int numDecodings(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var numDecodings = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "226",
        "expectedOutput": "3"
      },
      {
        "input": "06",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 246,
    "id": "burst-balloons",
    "title": "Maximum Coins from Balloons",
    "difficulty": "Hard",
    "topic": "Dynamic Programming",
    "description": "Burst balloons in an order that maximizes coins. Bursting balloon i earns leftValue * value[i] * rightValue, using 1 outside the array.",
    "examples": [
      {
        "input": "3 1 5 8",
        "output": "167"
      }
    ],
    "constraints": [
      "1 <= array.length <= 300"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxCoins(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxCoins(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxCoins(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxCoins = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 1 5 8",
        "expectedOutput": "167"
      }
    ]
  },
  {
    "problemNumber": 247,
    "id": "regular-expression-matching",
    "title": "Wildcard Pattern Matching",
    "difficulty": "Hard",
    "topic": "Dynamic Programming",
    "description": "Match a string against a pattern containing '.' for any one character and '*' for zero or more of the preceding character.",
    "examples": [
      {
        "input": "aab\nc*a*b",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= string and pattern lengths <= 30"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isMatch(self, s, p):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isMatch(String s, String p) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isMatch(string s, string p) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isMatch = function(s, p) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "aab\nc*a*b",
        "expectedOutput": "true"
      },
      {
        "input": "mississippi\nmis*is*p*.",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 248,
    "id": "wildcard-matching",
    "title": "Wildcard Matching",
    "difficulty": "Hard",
    "topic": "Dynamic Programming",
    "description": "Match a string against a pattern where '?' matches one character and '*' matches any sequence, including an empty sequence.",
    "examples": [
      {
        "input": "adceb\n*a*b",
        "output": "true"
      }
    ],
    "constraints": [
      "0 <= string and pattern lengths <= 2000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def wildcardMatch(self, s, p):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean wildcardMatch(String s, String p) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool wildcardMatch(string s, string p) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var wildcardMatch = function(s, p) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "adceb\n*a*b",
        "expectedOutput": "true"
      },
      {
        "input": "acdcb\na*c?b",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 249,
    "id": "stock-buy-sell-one",
    "title": "Best Time to Buy and Sell Once",
    "difficulty": "Easy",
    "topic": "Dynamic Programming",
    "description": "Choose one day to buy and a later day to sell a stock. Return the maximum possible profit, or zero if no profit is possible.",
    "examples": [
      {
        "input": "7 1 5 3 6 4",
        "output": "5"
      }
    ],
    "constraints": [
      "1 <= prices.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxProfit(self, prices):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxProfit(int[] prices) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxProfit(vector<int> prices) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxProfit = function(prices) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "7 1 5 3 6 4",
        "expectedOutput": "5"
      },
      {
        "input": "7 6 4 3 1",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 250,
    "id": "stock-buy-sell-many",
    "title": "Best Time to Buy and Sell Multiple Times",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "You may complete as many buy-sell transactions as you like, but may hold at most one share at a time. Return maximum profit.",
    "examples": [
      {
        "input": "7 1 5 3 6 4",
        "output": "7"
      }
    ],
    "constraints": [
      "1 <= prices.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxProfitMultiple(self, prices):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxProfitMultiple(int[] prices) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxProfitMultiple(vector<int> prices) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxProfitMultiple = function(prices) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "7 1 5 3 6 4",
        "expectedOutput": "7"
      },
      {
        "input": "1 2 3 4 5",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 251,
    "id": "product-except-self-p251",
    "title": "Product of Array Except Self",
    "difficulty": "Medium",
    "topic": "Arrays & Hashing",
    "description": "For each index, return the product of all array elements except the element at that index. Do not use division.",
    "examples": [
      {
        "input": "1 2 3 4",
        "output": "24 12 8 6"
      }
    ],
    "constraints": [
      "2 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def productExceptSelf(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] productExceptSelf(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> productExceptSelf(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var productExceptSelf = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4",
        "expectedOutput": "24 12 8 6"
      },
      {
        "input": "-1 1 0 -3 3",
        "expectedOutput": "0 0 9 0 0"
      }
    ]
  },
  {
    "problemNumber": 252,
    "id": "longest-consecutive-sequence-p252",
    "title": "Longest Consecutive Sequence",
    "difficulty": "Medium",
    "topic": "Arrays & Hashing",
    "description": "Find the length of the longest sequence of consecutive integer values in an unsorted array.",
    "examples": [
      {
        "input": "100 4 200 1 3 2",
        "output": "4"
      }
    ],
    "constraints": [
      "0 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def longestConsecutive(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int longestConsecutive(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int longestConsecutive(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var longestConsecutive = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "100 4 200 1 3 2",
        "expectedOutput": "4"
      },
      {
        "input": "0 3 7 2 5 8 4 6 0 1",
        "expectedOutput": "9"
      }
    ]
  },
  {
    "problemNumber": 253,
    "id": "top-k-frequent-elements-p253",
    "title": "Top K Frequent Elements",
    "difficulty": "Medium",
    "topic": "Arrays & Hashing",
    "description": "Return the k values that appear most frequently. If frequencies tie, either tied order is accepted.",
    "examples": [
      {
        "input": "1 1 1 2 2 3\n2",
        "output": "1 2"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000",
      "1 <= k <= number of unique values"
    ],
    "starterCode": {
      "python": "class Solution:\n    def topKFrequent(self, nums, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> topKFrequent(vector<int> nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var topKFrequent = function(nums, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 1 1 2 2 3\n2",
        "expectedOutput": "1 2"
      }
    ]
  },
  {
    "problemNumber": 254,
    "id": "group-anagrams-p254",
    "title": "Group Anagrams",
    "difficulty": "Medium",
    "topic": "Arrays & Hashing",
    "description": "Group words that contain the same letters. Each input word is lowercase and groups may be returned in any order.",
    "examples": [
      {
        "input": "eat tea tan ate nat bat",
        "output": "[eat,tea,ate] [tan,nat] [bat]"
      }
    ],
    "constraints": [
      "1 <= words.length <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def groupAnagrams(self, words):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<String>> groupAnagrams(String[] words) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<string>> groupAnagrams(vector<string> words) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var groupAnagrams = function(words) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "eat tea tan ate nat bat",
        "expectedOutput": "[eat,tea,ate] [tan,nat] [bat]"
      }
    ]
  },
  {
    "problemNumber": 255,
    "id": "valid-sudoku",
    "title": "Validate a Sudoku Board",
    "difficulty": "Medium",
    "topic": "Arrays & Hashing",
    "description": "Check whether a partially filled 9x9 Sudoku board is valid. Every row, column and 3x3 box must contain no repeated digit from 1 to 9.",
    "examples": [
      {
        "input": "9 rows of 9 characters; use . for empty cells",
        "output": "true or false"
      }
    ],
    "constraints": [
      "Board is exactly 9x9"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isValidSudoku(self, board):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isValidSudoku(char[][] board) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isValidSudoku(vector<vector<char>> board) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isValidSudoku = function(board) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 256,
    "id": "encode-decode-strings",
    "title": "Encode and Decode a List of Strings",
    "difficulty": "Medium",
    "topic": "Arrays & Hashing",
    "description": "Design an encoding format that converts a list of strings into one string and can restore the original list, including empty strings and delimiter characters.",
    "examples": [
      {
        "input": "4\nhello\nworld\n\ncode",
        "output": "hello | world | | code"
      }
    ],
    "constraints": [
      "Strings may contain any ordinary character"
    ],
    "starterCode": {
      "python": "class Solution:\n    def encodeDecode(self, strs):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String encodeDecode(List<String> strs) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string encodeDecode(vector<string> strs) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var encodeDecode = function(strs) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 257,
    "id": "valid-anagram-p257",
    "title": "Check Whether Two Strings Are Anagrams",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Determine whether two strings contain exactly the same characters with the same frequencies.",
    "examples": [
      {
        "input": "anagram\nnagaram",
        "output": "true"
      }
    ],
    "constraints": [
      "Strings contain lowercase English letters"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isAnagram(self, s, t):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isAnagram(String s, String t) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isAnagram = function(s, t) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "anagram\nnagaram",
        "expectedOutput": "true"
      },
      {
        "input": "rat\ncar",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 258,
    "id": "longest-common-prefix-p258",
    "title": "Longest Common Prefix",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Return the longest prefix shared by every string in the input list.",
    "examples": [
      {
        "input": "flower flow flight",
        "output": "fl"
      }
    ],
    "constraints": [
      "1 <= words.length <= 200"
    ],
    "starterCode": {
      "python": "class Solution:\n    def longestCommonPrefix(self, strs):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String longestCommonPrefix(String[] strs) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string longestCommonPrefix(vector<string> strs) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var longestCommonPrefix = function(strs) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "flower flow flight",
        "expectedOutput": "fl"
      },
      {
        "input": "dog racecar car",
        "expectedOutput": ""
      }
    ]
  },
  {
    "problemNumber": 259,
    "id": "reverse-words-sentence",
    "title": "Reverse the Order of Words",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Reverse the order of words in a sentence, remove extra spaces and use one space between words.",
    "examples": [
      {
        "input": "  the sky is blue  ",
        "output": "blue is sky the"
      }
    ],
    "constraints": [
      "1 <= sentence.length <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def reverseWords(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String reverseWords(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string reverseWords(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var reverseWords = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "  the sky is blue  ",
        "expectedOutput": "blue is sky the"
      },
      {
        "input": "hello world",
        "expectedOutput": "world hello"
      }
    ]
  },
  {
    "problemNumber": 260,
    "id": "string-compression-p260",
    "title": "Compress a Character Array",
    "difficulty": "Medium",
    "topic": "Strings",
    "description": "Replace consecutive repeated characters with the character followed by its count when the count exceeds one. Return the new length and compressed content.",
    "examples": [
      {
        "input": "a a b b c c c",
        "output": "a2b2c3"
      }
    ],
    "constraints": [
      "1 <= array.length <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def compress(self, chars):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int compress(char[] chars) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int compress(vector<char>& chars) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var compress = function(chars) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "a a b b c c c",
        "expectedOutput": "a2b2c3"
      },
      {
        "input": "a",
        "expectedOutput": "a"
      }
    ]
  },
  {
    "problemNumber": 261,
    "id": "first-unique-character-p261",
    "title": "First Unique Character",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Return the index of the first character that appears exactly once. Return -1 if no such character exists.",
    "examples": [
      {
        "input": "leetcode",
        "output": "0"
      }
    ],
    "constraints": [
      "1 <= string.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def firstUniqChar(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int firstUniqChar(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int firstUniqChar(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var firstUniqChar = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "leetcode",
        "expectedOutput": "0"
      },
      {
        "input": "aabb",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 262,
    "id": "isomorphic-strings",
    "title": "Isomorphic Strings",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Two strings are isomorphic if characters in one can be consistently replaced to form the other, with no two characters mapping to the same character.",
    "examples": [
      {
        "input": "egg\nadd",
        "output": "true"
      }
    ],
    "constraints": [
      "Strings have equal length"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isIsomorphic(self, s, t):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isIsomorphic(String s, String t) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isIsomorphic(string s, string t) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isIsomorphic = function(s, t) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "egg\nadd",
        "expectedOutput": "true"
      },
      {
        "input": "foo\nbar",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 263,
    "id": "rotate-string",
    "title": "String Rotation Check",
    "difficulty": "Easy",
    "topic": "Strings",
    "description": "Determine whether one string can be obtained by rotating another string without changing character order.",
    "examples": [
      {
        "input": "abcde\ncdeab",
        "output": "true"
      }
    ],
    "constraints": [
      "Strings may be empty"
    ],
    "starterCode": {
      "python": "class Solution:\n    def rotateString(self, s, goal):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean rotateString(String s, String goal) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool rotateString(string s, string goal) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var rotateString = function(s, goal) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "abcde\ncdeab",
        "expectedOutput": "true"
      },
      {
        "input": "abcde\nabced",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 264,
    "id": "longest-repeating-character-replacement",
    "title": "Longest Repeating Character Replacement",
    "difficulty": "Medium",
    "topic": "Sliding Window",
    "description": "Find the longest substring that can be made of one repeated uppercase letter after changing at most k characters.",
    "examples": [
      {
        "input": "A B A B\n2",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= string.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def characterReplacement(self, s, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int characterReplacement(String s, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int characterReplacement(string s, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var characterReplacement = function(s, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "ABAB\n2",
        "expectedOutput": "4"
      },
      {
        "input": "AABABBA\n1",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 265,
    "id": "permutation-in-string-p265",
    "title": "Permutation of a String",
    "difficulty": "Medium",
    "topic": "Sliding Window",
    "description": "Determine whether one string contains a substring that is a permutation of another string.",
    "examples": [
      {
        "input": "ab\n eidbaooo",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= string lengths <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def checkInclusion(self, s1, s2):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean checkInclusion(String s1, String s2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool checkInclusion(string s1, string s2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var checkInclusion = function(s1, s2) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "ab\neidbaooo",
        "expectedOutput": "true"
      },
      {
        "input": "ab\neidboaoo",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 266,
    "id": "minimum-window-substring",
    "title": "Minimum Window Containing All Characters",
    "difficulty": "Hard",
    "topic": "Sliding Window",
    "description": "Find the shortest substring of s containing every character of t with the required frequency. Return an empty string if none exists.",
    "examples": [
      {
        "input": "ADOBECODEBANC\nABC",
        "output": "BANC"
      }
    ],
    "constraints": [
      "1 <= s.length, t.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minWindow(self, s, t):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String minWindow(String s, String t) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string minWindow(string s, string t) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var minWindow = function(s, t) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "ADOBECODEBANC\nABC",
        "expectedOutput": "BANC"
      },
      {
        "input": "a\naa",
        "expectedOutput": ""
      }
    ]
  },
  {
    "problemNumber": 267,
    "id": "sliding-window-maximum-p267",
    "title": "Maximum in Every Sliding Window",
    "difficulty": "Hard",
    "topic": "Sliding Window",
    "description": "For every contiguous window of size k, return its maximum value.",
    "examples": [
      {
        "input": "1 3 -1 -3 5 3 6 7\n3",
        "output": "3 3 5 5 6 7"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000",
      "1 <= k <= array.length"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxSlidingWindow(self, nums, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> maxSlidingWindow(vector<int> nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var maxSlidingWindow = function(nums, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 3 -1 -3 5 3 6 7\n3",
        "expectedOutput": "3 3 5 5 6 7"
      },
      {
        "input": "1\n1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 268,
    "id": "subarray-sum-equals-k-p268",
    "title": "Count Subarrays with Sum K",
    "difficulty": "Medium",
    "topic": "Arrays & Hashing",
    "description": "Count contiguous subarrays whose elements sum to exactly k. Values may be negative.",
    "examples": [
      {
        "input": "1 1 1\n2",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= array.length <= 20000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def subarraySum(self, nums, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int subarraySum(int[] nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int subarraySum(vector<int> nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var subarraySum = function(nums, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 1 1\n2",
        "expectedOutput": "2"
      },
      {
        "input": "1 2 3\n3",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 269,
    "id": "minimum-size-subarray-sum-p269",
    "title": "Minimum Length Subarray",
    "difficulty": "Medium",
    "topic": "Sliding Window",
    "description": "Find the minimum length of a contiguous subarray whose sum is at least target. Return zero if no such subarray exists.",
    "examples": [
      {
        "input": "7\n2 3 1 2 4 3",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000",
      "All values are positive"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minSubArrayLen(self, target, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minSubArrayLen(int target, int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minSubArrayLen(int target, vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minSubArrayLen = function(target, nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "7\n2 3 1 2 4 3",
        "expectedOutput": "2"
      },
      {
        "input": "15\n1 2 3 4 5",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "problemNumber": 270,
    "id": "longest-substring-without-repeat",
    "title": "Longest Substring Without Repeating Characters",
    "difficulty": "Medium",
    "topic": "Sliding Window",
    "description": "Return the length of the longest substring containing no repeated characters.",
    "examples": [
      {
        "input": "abcabcbb",
        "output": "3"
      }
    ],
    "constraints": [
      "0 <= string.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def lengthOfLongestSubstring(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int lengthOfLongestSubstring(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var lengthOfLongestSubstring = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "abcabcbb",
        "expectedOutput": "3"
      },
      {
        "input": "bbbbb",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 271,
    "id": "find-all-anagrams-p271",
    "title": "Find All Anagram Starting Indices",
    "difficulty": "Medium",
    "topic": "Sliding Window",
    "description": "Return all starting indices where a substring of s is an anagram of p.",
    "examples": [
      {
        "input": "cbaebabacd\nabc",
        "output": "0 6"
      }
    ],
    "constraints": [
      "1 <= s.length, p.length <= 30000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findAnagrams(self, s, p):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> findAnagrams(String s, String p) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> findAnagrams(string s, string p) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var findAnagrams = function(s, p) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "cbaebabacd\nabc",
        "expectedOutput": "0 6"
      },
      {
        "input": "abab\nab",
        "expectedOutput": "0 1 2"
      }
    ]
  },
  {
    "problemNumber": 272,
    "id": "fruit-into-baskets",
    "title": "Collect Fruits with Two Baskets",
    "difficulty": "Medium",
    "topic": "Sliding Window",
    "description": "Find the longest contiguous segment containing at most two distinct values.",
    "examples": [
      {
        "input": "1 2 1",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def totalFruit(self, fruits):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int totalFruit(int[] fruits) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int totalFruit(vector<int> fruits) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var totalFruit = function(fruits) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 1",
        "expectedOutput": "3"
      },
      {
        "input": "0 1 2 2",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "problemNumber": 273,
    "id": "max-consecutive-ones-after-flips",
    "title": "Maximum Consecutive Ones with Flips",
    "difficulty": "Medium",
    "topic": "Sliding Window",
    "description": "Find the longest contiguous sequence of ones after changing at most k zeroes into ones.",
    "examples": [
      {
        "input": "1 1 1 0 0 0 1 1 1 1 0\n2",
        "output": "6"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def longestOnes(self, nums, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int longestOnes(int[] nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int longestOnes(vector<int> nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var longestOnes = function(nums, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 1 1 0 0 0 1 1 1 1 0\n2",
        "expectedOutput": "6"
      },
      {
        "input": "0 0 0 1\n1",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 274,
    "id": "container-with-most-water",
    "title": "Container with Most Water",
    "difficulty": "Medium",
    "topic": "Two Pointers",
    "description": "Choose two vertical lines that form a container holding the maximum amount of water.",
    "examples": [
      {
        "input": "1 8 6 2 5 4 8 3 7",
        "output": "49"
      }
    ],
    "constraints": [
      "2 <= heights.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxArea(self, height):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxArea(int[] height) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxArea(vector<int> height) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxArea = function(height) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 8 6 2 5 4 8 3 7",
        "expectedOutput": "49"
      },
      {
        "input": "1 1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 275,
    "id": "three-sum-p275",
    "title": "Three Values with Zero Sum",
    "difficulty": "Medium",
    "topic": "Two Pointers",
    "description": "Return all unique triplets whose values add up to zero. Do not return duplicate triplets.",
    "examples": [
      {
        "input": "-1 0 1 2 -1 -4",
        "output": "[-1,-1,2] [-1,0,1]"
      }
    ],
    "constraints": [
      "3 <= array.length <= 3000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def threeSum(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var threeSum = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "-1 0 1 2 -1 -4",
        "expectedOutput": "[-1,-1,2] [-1,0,1]"
      }
    ]
  },
  {
    "problemNumber": 276,
    "id": "invert-binary-tree-p276",
    "title": "Invert a Binary Tree",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Swap the left and right child of every node in a binary tree. Input is a level-order list, using null for missing nodes.",
    "examples": [
      {
        "input": "4 2 7 1 3 6 9",
        "output": "4 7 2 9 6 3 1"
      }
    ],
    "constraints": [
      "0 <= node count <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def invertTree(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public TreeNode invertTree(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    TreeNode* invertTree(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var invertTree = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 277,
    "id": "maximum-depth-binary-tree-p277",
    "title": "Maximum Depth of a Binary Tree",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Return the number of nodes on the longest root-to-leaf path.",
    "examples": [
      {
        "input": "3 9 20 null null 15 7",
        "output": "3"
      }
    ],
    "constraints": [
      "0 <= node count <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxDepth(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxDepth(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxDepth(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxDepth = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 278,
    "id": "same-binary-tree",
    "title": "Check Whether Two Trees Are Identical",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Determine whether two binary trees have identical structure and equal values at corresponding nodes.",
    "examples": [
      {
        "input": "1 2 3\n1 2 3",
        "output": "true"
      }
    ],
    "constraints": [
      "0 <= node count <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isSameTree(self, p, q):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isSameTree(TreeNode p, TreeNode q) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isSameTree(TreeNode* p, TreeNode* q) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isSameTree = function(p, q) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 279,
    "id": "symmetric-binary-tree",
    "title": "Symmetric Binary Tree",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Determine whether a binary tree is a mirror image of itself around its root.",
    "examples": [
      {
        "input": "1 2 2 3 4 4 3",
        "output": "true"
      }
    ],
    "constraints": [
      "0 <= node count <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isSymmetric(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isSymmetric(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isSymmetric(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isSymmetric = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 280,
    "id": "path-sum-tree",
    "title": "Root-to-Leaf Path Sum",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Determine whether the tree contains a root-to-leaf path whose node values add up to target.",
    "examples": [
      {
        "input": "5 4 8 11 null 13 4 7 2 null null null 1\n22",
        "output": "true"
      }
    ],
    "constraints": [
      "0 <= node count <= 5000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def hasPathSum(self, root, targetSum):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean hasPathSum(TreeNode root, int targetSum) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool hasPathSum(TreeNode* root, int targetSum) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var hasPathSum = function(root, targetSum) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 281,
    "id": "binary-tree-level-order-p281",
    "title": "Level Order Traversal",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Return the values of a binary tree grouped by depth, from left to right.",
    "examples": [
      {
        "input": "3 9 20 null null 15 7",
        "output": "[3] [9,20] [15,7]"
      }
    ],
    "constraints": [
      "0 <= node count <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def levelOrder(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> levelOrder(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var levelOrder = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 282,
    "id": "validate-bst-p282",
    "title": "Validate a Binary Search Tree",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Determine whether a binary tree satisfies strict BST ordering at every node.",
    "examples": [
      {
        "input": "2 1 3",
        "output": "true"
      }
    ],
    "constraints": [
      "0 <= node count <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isValidBST(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isValidBST(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isValidBST(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isValidBST = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 283,
    "id": "kth-smallest-bst-p283",
    "title": "Kth Smallest Value in a BST",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Return the kth smallest value in a binary search tree. k is one-based.",
    "examples": [
      {
        "input": "3 1 4 null 2\n1",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= k <= number of nodes"
    ],
    "starterCode": {
      "python": "class Solution:\n    def kthSmallest(self, root, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int kthSmallest(TreeNode root, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int kthSmallest(TreeNode* root, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var kthSmallest = function(root, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 284,
    "id": "lowest-common-ancestor-bst-p284",
    "title": "Lowest Common Ancestor in a BST",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Given two existing nodes in a binary search tree, return their lowest common ancestor.",
    "examples": [
      {
        "input": "6 2 8 0 4 7 9 3 5\n2 8",
        "output": "6"
      }
    ],
    "constraints": [
      "All node values are unique"
    ],
    "starterCode": {
      "python": "class Solution:\n    def lowestCommonAncestor(self, root, p, q):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var lowestCommonAncestor = function(root, p, q) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 285,
    "id": "diameter-binary-tree-p285",
    "title": "Diameter of a Binary Tree",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Return the number of edges on the longest path between any two nodes in the tree.",
    "examples": [
      {
        "input": "1 2 3 4 5",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= node count <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def diameterOfBinaryTree(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int diameterOfBinaryTree(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int diameterOfBinaryTree(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var diameterOfBinaryTree = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 286,
    "id": "number-of-islands-p286",
    "title": "Count Islands in a Grid",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Count connected groups of land cells in a grid. Land is 1 and water is 0. Cells connect horizontally or vertically.",
    "examples": [
      {
        "input": "4 5\n1 1 0 0 0\n1 1 0 0 0\n0 0 1 0 0\n0 0 0 1 1",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 300"
    ],
    "starterCode": {
      "python": "class Solution:\n    def numIslands(self, grid):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int numIslands(char[][] grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int numIslands(vector<vector<char>> grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var numIslands = function(grid) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 287,
    "id": "flood-fill-p287",
    "title": "Flood Fill an Image",
    "difficulty": "Easy",
    "topic": "Graphs",
    "description": "Starting from a cell, replace its colour and the colour of all connected neighbours that originally had the same colour.",
    "examples": [
      {
        "input": "3 3\n1 1 1\n1 1 0\n1 0 1\n1 1 2",
        "output": "2 2 2 / 2 2 0 / 2 0 1"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 50"
    ],
    "starterCode": {
      "python": "class Solution:\n    def floodFill(self, image, sr, sc, color):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[][] floodFill(int[][] image, int sr, int sc, int color) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0][0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> floodFill(vector<vector<int>> image, int sr, int sc, int color) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var floodFill = function(image, sr, sc, color) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 288,
    "id": "rotting-oranges-p288",
    "title": "Time for All Oranges to Rot",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "In a grid, 0 is empty, 1 is fresh and 2 is rotten. Every minute, rotten oranges infect adjacent fresh oranges. Return minutes needed to rot all oranges, or -1 if impossible.",
    "examples": [
      {
        "input": "3 3\n2 1 1\n1 1 0\n0 1 1",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 10"
    ],
    "starterCode": {
      "python": "class Solution:\n    def orangesRotting(self, grid):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int orangesRotting(int[][] grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int orangesRotting(vector<vector<int>> grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var orangesRotting = function(grid) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 289,
    "id": "course-schedule-p289",
    "title": "Can All Courses Be Completed?",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "There are n courses and prerequisite pairs. Determine whether all courses can be completed without a dependency cycle.",
    "examples": [
      {
        "input": "2 1\n1 0",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= n <= 2000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def canFinish(self, numCourses, prerequisites):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool canFinish(int numCourses, vector<vector<int>> prerequisites) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var canFinish = function(numCourses, prerequisites) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 290,
    "id": "course-order",
    "title": "Find a Valid Course Order",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Return an order in which all courses can be completed while respecting prerequisites. Return an empty list if no valid order exists.",
    "examples": [
      {
        "input": "2 1\n1 0",
        "output": "0 1"
      }
    ],
    "constraints": [
      "1 <= n <= 2000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findOrder(self, numCourses, prerequisites):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] findOrder(int numCourses, int[][] prerequisites) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> findOrder(int numCourses, vector<vector<int>> prerequisites) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var findOrder = function(numCourses, prerequisites) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 291,
    "id": "graph-valid-tree-p291",
    "title": "Determine Whether a Graph Is a Tree",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given n vertices and undirected edges, determine whether the graph is connected and contains no cycle.",
    "examples": [
      {
        "input": "5 4\n0 1\n0 2\n0 3\n1 4",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= n <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def validTree(self, n, edges):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean validTree(int n, int[][] edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool validTree(int n, vector<vector<int>> edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var validTree = function(n, edges) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 292,
    "id": "connected-components",
    "title": "Count Connected Components",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given an undirected graph with vertices numbered from 0 to n-1, count its connected components.",
    "examples": [
      {
        "input": "5 3\n0 1\n1 2\n3 4",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= n <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def countComponents(self, n, edges):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int countComponents(int n, int[][] edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int countComponents(int n, vector<vector<int>> edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var countComponents = function(n, edges) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 293,
    "id": "network-delay-time-p293",
    "title": "Network Delay Time",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Directed weighted edges describe signal travel times. Find the time for a signal from source k to reach every node, or -1 if some node is unreachable.",
    "examples": [
      {
        "input": "4 3\n2 1 1\n2 3 1\n3 4 1\n2",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= n <= 100",
      "Edge weights are positive"
    ],
    "starterCode": {
      "python": "class Solution:\n    def networkDelayTime(self, times, n, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int networkDelayTime(int[][] times, int n, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int networkDelayTime(vector<vector<int>> times, int n, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var networkDelayTime = function(times, n, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 294,
    "id": "cheapest-flight-k-stops",
    "title": "Cheapest Flight with Limited Stops",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Find the lowest price from a source city to a destination using at most k stops. Each flight line contains source, destination and price.",
    "examples": [
      {
        "input": "3 3\n0 1 100\n1 2 100\n0 2 500\n0 2 1",
        "output": "200"
      }
    ],
    "constraints": [
      "1 <= number of cities <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findCheapestPrice(self, n, flights, src, dst, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findCheapestPrice(int n, vector<vector<int>> flights, int src, int dst, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var findCheapestPrice = function(n, flights, src, dst, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 295,
    "id": "kth-largest-stream",
    "title": "Kth Largest Value in a Stream",
    "difficulty": "Easy",
    "topic": "Heaps & Tries",
    "description": "Maintain a stream of integers and return the kth largest value after each insertion. The initial stream contains at least k values.",
    "examples": [
      {
        "input": "3\n4 5 8 2\n3 5 10 9 4",
        "output": "4 5 5 8 8"
      }
    ],
    "constraints": [
      "1 <= k <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def kthLargestStream(self, k, initial, additions):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] kthLargestStream(int k, int[] initial, int[] additions) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> kthLargestStream(int k, vector<int> initial, vector<int> additions) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var kthLargestStream = function(k, initial, additions) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 296,
    "id": "last-stone-weight-p296",
    "title": "Last Stone Weight",
    "difficulty": "Easy",
    "topic": "Heaps & Tries",
    "description": "Repeatedly take the two heaviest stones. If they differ, put the difference back. Return the final weight, or zero if no stones remain.",
    "examples": [
      {
        "input": "2 7 4 1 8 1",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= stones.length <= 30000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def lastStoneWeight(self, stones):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int lastStoneWeight(int[] stones) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int lastStoneWeight(vector<int> stones) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var lastStoneWeight = function(stones) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 7 4 1 8 1",
        "expectedOutput": "1"
      },
      {
        "input": "1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 297,
    "id": "k-closest-points-p297",
    "title": "K Closest Points to the Origin",
    "difficulty": "Medium",
    "topic": "Heaps & Tries",
    "description": "Return the k points with the smallest squared Euclidean distance from the origin. Points may be returned in any order.",
    "examples": [
      {
        "input": "3\n1 3\n-2 2\n2 -2\n2",
        "output": "[-2,2] [2,-2]"
      }
    ],
    "constraints": [
      "1 <= points.length <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def kClosest(self, points, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[][] kClosest(int[][] points, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0][0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> kClosest(vector<vector<int>> points, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var kClosest = function(points, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 298,
    "id": "single-number-p298",
    "title": "Find the Single Number",
    "difficulty": "Easy",
    "topic": "Bit Manipulation",
    "description": "Every value appears exactly twice except one value. Find the value that appears once using constant extra space.",
    "examples": [
      {
        "input": "4 1 2 1 2",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= array.length <= 30000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def singleNumber(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int singleNumber(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int singleNumber(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var singleNumber = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "4 1 2 1 2",
        "expectedOutput": "4"
      },
      {
        "input": "2 2 1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 299,
    "id": "count-set-bits",
    "title": "Count Set Bits",
    "difficulty": "Easy",
    "topic": "Bit Manipulation",
    "description": "Return the number of 1 bits in the binary representation of a non-negative integer.",
    "examples": [
      {
        "input": "11",
        "output": "3"
      }
    ],
    "constraints": [
      "0 <= n <= 2147483647"
    ],
    "starterCode": {
      "python": "class Solution:\n    def hammingWeight(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int hammingWeight(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int hammingWeight(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var hammingWeight = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "11",
        "expectedOutput": "3"
      },
      {
        "input": "128",
        "expectedOutput": "1"
      },
      {
        "input": "0",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 300,
    "id": "missing-number-p300",
    "title": "Find the Missing Number",
    "difficulty": "Easy",
    "topic": "Bit Manipulation",
    "description": "An array contains n distinct values from the range 0 through n. Return the one missing value.",
    "examples": [
      {
        "input": "3 0 1",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def missingNumber(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int missingNumber(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int missingNumber(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var missingNumber = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 0 1",
        "expectedOutput": "2"
      },
      {
        "input": "0 1",
        "expectedOutput": "2"
      },
      {
        "input": "9 6 4 2 3 5 7 0 1",
        "expectedOutput": "8"
      }
    ]
  },
  {
    "problemNumber": 301,
    "id": "valid-parentheses-extended",
    "title": "Validate Bracket Sequences",
    "difficulty": "Easy",
    "topic": "Stacks & Queues",
    "description": "Determine whether a string containing (, ), {, }, [ and ] is correctly balanced.",
    "examples": [
      {
        "input": "{[()]}",
        "output": "true"
      }
    ],
    "constraints": [
      "0 <= string.length <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isValid(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isValid(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isValid(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isValid = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "{[()]}",
        "expectedOutput": "true"
      },
      {
        "input": "([)]",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 302,
    "id": "implement-min-stack",
    "title": "Implement a Minimum Stack",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "Design a stack supporting push, pop, top and retrieving the minimum element in constant time. Operations are supplied as lines.",
    "examples": [
      {
        "input": "push 3\npush 5\npush 2\ngetMin\npop\ngetMin",
        "output": "2 3"
      }
    ],
    "constraints": [
      "At most 100000 operations"
    ],
    "starterCode": {
      "python": "class Solution:\n    def MinStack(self, operations):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] MinStack(String[] operations) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> MinStack(vector<string> operations) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var MinStack = function(operations) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 303,
    "id": "evaluate-postfix-expression",
    "title": "Evaluate a Postfix Expression",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "Evaluate an expression written in Reverse Polish Notation using integer operands and +, -, * and / operators.",
    "examples": [
      {
        "input": "2 1 + 3 *",
        "output": "9"
      }
    ],
    "constraints": [
      "1 <= token count <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def evalRPN(self, tokens):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int evalRPN(String[] tokens) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int evalRPN(vector<string> tokens) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var evalRPN = function(tokens) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 1 + 3 *",
        "expectedOutput": "9"
      },
      {
        "input": "4 13 5 / +",
        "expectedOutput": "6"
      }
    ]
  },
  {
    "problemNumber": 304,
    "id": "daily-temperatures-p304",
    "title": "Days Until a Warmer Temperature",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "For each day's temperature, find how many days must pass before a warmer temperature occurs. Return zero if none occurs.",
    "examples": [
      {
        "input": "73 74 75 71 69 72 76 73",
        "output": "1 1 4 2 1 1 0 0"
      }
    ],
    "constraints": [
      "1 <= temperatures.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def dailyTemperatures(self, temperatures):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> dailyTemperatures(vector<int> temperatures) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var dailyTemperatures = function(temperatures) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "73 74 75 71 69 72 76 73",
        "expectedOutput": "1 1 4 2 1 1 0 0"
      }
    ]
  },
  {
    "problemNumber": 305,
    "id": "next-greater-element-p305",
    "title": "Next Greater Element",
    "difficulty": "Easy",
    "topic": "Stacks & Queues",
    "description": "For each value in the first array, find the next greater value to its right in the second array. Return -1 when no greater value exists.",
    "examples": [
      {
        "input": "4 1 2\n1 3 4 2",
        "output": "-1 3 -1"
      }
    ],
    "constraints": [
      "All values in the second array are distinct"
    ],
    "starterCode": {
      "python": "class Solution:\n    def nextGreaterElement(self, nums1, nums2):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] nextGreaterElement(int[] nums1, int[] nums2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> nextGreaterElement(vector<int> nums1, vector<int> nums2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var nextGreaterElement = function(nums1, nums2) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "4 1 2\n1 3 4 2",
        "expectedOutput": "-1 3 -1"
      }
    ]
  },
  {
    "problemNumber": 306,
    "id": "largest-rectangle-histogram-p306",
    "title": "Largest Rectangle in a Histogram",
    "difficulty": "Hard",
    "topic": "Stacks & Queues",
    "description": "Given bar heights in a histogram, find the largest rectangular area that can be formed.",
    "examples": [
      {
        "input": "2 1 5 6 2 3",
        "output": "10"
      }
    ],
    "constraints": [
      "1 <= heights.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def largestRectangleArea(self, heights):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int largestRectangleArea(int[] heights) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int largestRectangleArea(vector<int> heights) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var largestRectangleArea = function(heights) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 1 5 6 2 3",
        "expectedOutput": "10"
      },
      {
        "input": "2 4",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "problemNumber": 307,
    "id": "simplify-unix-path",
    "title": "Simplify a Unix File Path",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "Convert an absolute Unix-style path into its simplified canonical form. Handle '.', '..' and repeated slashes.",
    "examples": [
      {
        "input": "/home//user/../docs/",
        "output": "/home/docs"
      }
    ],
    "constraints": [
      "1 <= path.length <= 3000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def simplifyPath(self, path):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String simplifyPath(String path) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string simplifyPath(string path) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var simplifyPath = function(path) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "/home//user/../docs/",
        "expectedOutput": "/home/docs"
      },
      {
        "input": "/../",
        "expectedOutput": "/"
      }
    ]
  },
  {
    "problemNumber": 308,
    "id": "decode-encoded-string",
    "title": "Decode an Encoded String",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "Decode expressions where k[substring] means that the substring is repeated k times. Encodings may be nested.",
    "examples": [
      {
        "input": "3[a2[c]]",
        "output": "accaccacc"
      }
    ],
    "constraints": [
      "1 <= encoded.length <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def decodeString(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String decodeString(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string decodeString(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var decodeString = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "3[a2[c]]",
        "expectedOutput": "accaccacc"
      },
      {
        "input": "2[abc]3[cd]ef",
        "expectedOutput": "abcabccdcdcdef"
      }
    ]
  },
  {
    "problemNumber": 309,
    "id": "circular-queue",
    "title": "Design a Circular Queue",
    "difficulty": "Medium",
    "topic": "Stacks & Queues",
    "description": "Design a fixed-size circular queue supporting insertion, deletion, front and rear lookup, and empty/full checks.",
    "examples": [
      {
        "input": "3\nenQueue 1\nenQueue 2\nenQueue 3\nenQueue 4\nrear\ndeQueue\nenQueue 4\nrear",
        "output": "true true true false 3 true true 4"
      }
    ],
    "constraints": [
      "1 <= capacity <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def MyCircularQueue(self, capacity, operations):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String[] MyCircularQueue(int capacity, String[] operations) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<string> MyCircularQueue(int capacity, vector<string> operations) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var MyCircularQueue = function(capacity, operations) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 310,
    "id": "sliding-window-median",
    "title": "Median of Every Sliding Window",
    "difficulty": "Hard",
    "topic": "Stacks & Queues",
    "description": "For every window of size k, calculate its median. For even-sized windows, return the average of the two middle values.",
    "examples": [
      {
        "input": "1 3 -1 -3 5 3 6 7\n3",
        "output": "1 -1 -1 3 5 6"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def medianSlidingWindow(self, nums, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public double[] medianSlidingWindow(int[] nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<double> medianSlidingWindow(vector<int> nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var medianSlidingWindow = function(nums, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "1 3 -1 -3 5 3 6 7\n3",
        "expectedOutput": "1 -1 -1 3 5 6"
      }
    ]
  },
  {
    "problemNumber": 311,
    "id": "reverse-linked-list-p311",
    "title": "Reverse a Linked List",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "description": "Reverse a singly linked list and return its new head. Input is a sequence of node values.",
    "examples": [
      {
        "input": "1 2 3 4 5",
        "output": "5 4 3 2 1"
      }
    ],
    "constraints": [
      "0 <= node count <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def reverseList(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode reverseList(ListNode head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var reverseList = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 312,
    "id": "merge-two-sorted-lists-p312",
    "title": "Merge Two Sorted Linked Lists",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "description": "Merge two sorted singly linked lists into one sorted list.",
    "examples": [
      {
        "input": "1 2 4\n1 3 4",
        "output": "1 1 2 3 4 4"
      }
    ],
    "constraints": [
      "Both lists are sorted"
    ],
    "starterCode": {
      "python": "class Solution:\n    def mergeTwoLists(self, list1, list2):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var mergeTwoLists = function(list1, list2) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 313,
    "id": "linked-list-cycle-p313",
    "title": "Detect a Cycle in a Linked List",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "description": "Determine whether a singly linked list contains a cycle. The input gives node values and the index where the tail connects, or -1.",
    "examples": [
      {
        "input": "3 2 0 -4\n1",
        "output": "true"
      }
    ],
    "constraints": [
      "0 <= node count <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def hasCycle(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean hasCycle(ListNode head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool hasCycle(ListNode* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var hasCycle = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 314,
    "id": "middle-linked-list-p314",
    "title": "Find the Middle of a Linked List",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "description": "Return the middle node of a linked list. If there are two middle nodes, return the second one.",
    "examples": [
      {
        "input": "1 2 3 4 5",
        "output": "3 4 5"
      }
    ],
    "constraints": [
      "1 <= node count <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def middleNode(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode middleNode(ListNode head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* middleNode(ListNode* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var middleNode = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 315,
    "id": "remove-nth-node-p315",
    "title": "Remove the Nth Node from the End",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "description": "Remove the nth node from the end of a singly linked list and return the updated head.",
    "examples": [
      {
        "input": "1 2 3 4 5\n2",
        "output": "1 2 3 5"
      }
    ],
    "constraints": [
      "1 <= node count <= 30000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def removeNthFromEnd(self, head, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode removeNthFromEnd(ListNode head, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* removeNthFromEnd(ListNode* head, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var removeNthFromEnd = function(head, n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 316,
    "id": "reorder-linked-list",
    "title": "Reorder a Linked List",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "description": "Reorder a list from L0, L1, ..., Ln into L0, Ln, L1, Ln-1 and so on.",
    "examples": [
      {
        "input": "1 2 3 4 5",
        "output": "1 5 2 4 3"
      }
    ],
    "constraints": [
      "1 <= node count <= 50000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def reorderList(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public void reorderList(ListNode head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void reorderList(ListNode* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n};\n",
      "javascript": "var reorderList = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Modify the input in-place.\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 317,
    "id": "add-two-numbers-lists",
    "title": "Add Two Numbers as Linked Lists",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "description": "Two linked lists store non-negative integers in reverse digit order. Add the numbers and return the result as a linked list.",
    "examples": [
      {
        "input": "2 4 3\n5 6 4",
        "output": "7 0 8"
      }
    ],
    "constraints": [
      "1 <= list length <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def addTwoNumbers(self, l1, l2):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var addTwoNumbers = function(l1, l2) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 318,
    "id": "intersection-linked-lists-p318",
    "title": "Find the Intersection of Two Lists",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "description": "Find the node at which two singly linked lists intersect. If they do not intersect, return null.",
    "examples": [
      {
        "input": "4 1 8 4 5\n5 6 1 8 4 5",
        "output": "8"
      }
    ],
    "constraints": [
      "0 <= list lengths <= 30000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def getIntersectionNode(self, headA, headB):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var getIntersectionNode = function(headA, headB) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 319,
    "id": "copy-random-list",
    "title": "Copy a List with Random Pointers",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "description": "Create a deep copy of a linked list where each node has both a next pointer and a random pointer.",
    "examples": [
      {
        "input": "Node values and random indices",
        "output": "Deep-copied list"
      }
    ],
    "constraints": [
      "0 <= node count <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def copyRandomList(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public Node copyRandomList(Node head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    Node* copyRandomList(Node* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var copyRandomList = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 320,
    "id": "merge-k-sorted-lists-p320",
    "title": "Merge K Sorted Linked Lists",
    "difficulty": "Hard",
    "topic": "Linked Lists",
    "description": "Merge k sorted linked lists into one sorted linked list.",
    "examples": [
      {
        "input": "3\n1 4 5\n1 3 4\n2 6",
        "output": "1 1 2 3 4 4 5 6"
      }
    ],
    "constraints": [
      "0 <= k <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def mergeKLists(self, lists):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode mergeKLists(ListNode[] lists) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* mergeKLists(vector<ListNode*> lists) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var mergeKLists = function(lists) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 321,
    "id": "remove-duplicates-sorted-list",
    "title": "Remove Duplicates from a Sorted List",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "description": "Remove repeated values from a sorted linked list so each value appears only once.",
    "examples": [
      {
        "input": "1 1 2 3 3",
        "output": "1 2 3"
      }
    ],
    "constraints": [
      "0 <= node count <= 30000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def deleteDuplicates(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode deleteDuplicates(ListNode head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* deleteDuplicates(ListNode* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var deleteDuplicates = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 322,
    "id": "rotate-linked-list",
    "title": "Rotate a Linked List",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "description": "Rotate a linked list to the right by k positions.",
    "examples": [
      {
        "input": "1 2 3 4 5\n2",
        "output": "4 5 1 2 3"
      }
    ],
    "constraints": [
      "0 <= node count <= 500"
    ],
    "starterCode": {
      "python": "class Solution:\n    def rotateRight(self, head, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode rotateRight(ListNode head, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* rotateRight(ListNode* head, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var rotateRight = function(head, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 323,
    "id": "swap-pairs-linked-list",
    "title": "Swap Nodes in Pairs",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "description": "Swap every two adjacent nodes in a linked list without changing node values.",
    "examples": [
      {
        "input": "1 2 3 4",
        "output": "2 1 4 3"
      }
    ],
    "constraints": [
      "0 <= node count <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def swapPairs(self, head):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode swapPairs(ListNode head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* swapPairs(ListNode* head) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var swapPairs = function(head) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 324,
    "id": "reverse-nodes-k-group",
    "title": "Reverse Nodes in Groups",
    "difficulty": "Hard",
    "topic": "Linked Lists",
    "description": "Reverse nodes in groups of size k. Any remaining group smaller than k must remain unchanged.",
    "examples": [
      {
        "input": "1 2 3 4 5\n2",
        "output": "2 1 4 3 5"
      }
    ],
    "constraints": [
      "1 <= node count <= 5000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def reverseKGroup(self, head, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public ListNode reverseKGroup(ListNode head, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ListNode* reverseKGroup(ListNode* head, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var reverseKGroup = function(head, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 325,
    "id": "lru-cache",
    "title": "Design an LRU Cache",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "description": "Design a least-recently-used cache with get and put operations. Both operations should run in constant average time.",
    "examples": [
      {
        "input": "2\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2",
        "output": "1 -1"
      }
    ],
    "constraints": [
      "1 <= capacity <= 3000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def LRUCache(self, capacity, operations):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] LRUCache(int capacity, String[] operations) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> LRUCache(int capacity, vector<string> operations) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var LRUCache = function(capacity, operations) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 326,
    "id": "preorder-tree-traversal",
    "title": "Binary Tree Preorder Traversal",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Return the preorder traversal of a binary tree: root, left subtree, right subtree.",
    "examples": [
      {
        "input": "1 null 2 3",
        "output": "1 2 3"
      }
    ],
    "constraints": [
      "0 <= node count <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def preorderTraversal(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> preorderTraversal(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> preorderTraversal(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var preorderTraversal = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 327,
    "id": "inorder-tree-traversal",
    "title": "Binary Tree Inorder Traversal",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Return the inorder traversal of a binary tree: left subtree, root, right subtree.",
    "examples": [
      {
        "input": "1 null 2 3",
        "output": "1 3 2"
      }
    ],
    "constraints": [
      "0 <= node count <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def inorderTraversal(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> inorderTraversal(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> inorderTraversal(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var inorderTraversal = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 328,
    "id": "postorder-tree-traversal",
    "title": "Binary Tree Postorder Traversal",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "Return the postorder traversal of a binary tree: left subtree, right subtree, root.",
    "examples": [
      {
        "input": "1 null 2 3",
        "output": "3 2 1"
      }
    ],
    "constraints": [
      "0 <= node count <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def postorderTraversal(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> postorderTraversal(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> postorderTraversal(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var postorderTraversal = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 329,
    "id": "right-side-tree-view",
    "title": "Right Side View of a Binary Tree",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Return the node visible at each depth when looking at a binary tree from its right side.",
    "examples": [
      {
        "input": "1 2 3 null 5 null 4",
        "output": "1 3 4"
      }
    ],
    "constraints": [
      "0 <= node count <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def rightSideView(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> rightSideView(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> rightSideView(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var rightSideView = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 330,
    "id": "balanced-binary-tree-p330",
    "title": "Check Whether a Tree Is Balanced",
    "difficulty": "Easy",
    "topic": "Trees & BST",
    "description": "A binary tree is height-balanced if the heights of its left and right subtrees differ by no more than one at every node. Check whether it is balanced.",
    "examples": [
      {
        "input": "3 9 20 null null 15 7",
        "output": "true"
      }
    ],
    "constraints": [
      "0 <= node count <= 5000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isBalanced(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isBalanced(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isBalanced(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isBalanced = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 331,
    "id": "construct-tree-preorder-inorder-p331",
    "title": "Build Tree from Preorder and Inorder",
    "difficulty": "Medium",
    "topic": "Trees & BST",
    "description": "Construct a binary tree from its preorder and inorder traversal arrays. All values are unique.",
    "examples": [
      {
        "input": "3 9 20 15 7\n9 3 15 20 7",
        "output": "3 9 20 null null 15 7"
      }
    ],
    "constraints": [
      "1 <= node count <= 3000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def buildTree(self, preorder, inorder):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public TreeNode buildTree(int[] preorder, int[] inorder) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    TreeNode* buildTree(vector<int> preorder, vector<int> inorder) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var buildTree = function(preorder, inorder) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 332,
    "id": "serialize-deserialize-tree",
    "title": "Serialize and Deserialize a Binary Tree",
    "difficulty": "Hard",
    "topic": "Trees & BST",
    "description": "Design a serialization format for a binary tree and implement deserialization to reconstruct the original tree.",
    "examples": [
      {
        "input": "1 2 3 null null 4 5",
        "output": "1 2 3 null null 4 5"
      }
    ],
    "constraints": [
      "0 <= node count <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def serializeDeserialize(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String serializeDeserialize(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string serializeDeserialize(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var serializeDeserialize = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 333,
    "id": "maximum-path-sum-tree",
    "title": "Maximum Path Sum in a Binary Tree",
    "difficulty": "Hard",
    "topic": "Trees & BST",
    "description": "Find the maximum sum of values along any non-empty path in a binary tree. A path may start and end at any nodes.",
    "examples": [
      {
        "input": "1 2 3",
        "output": "6"
      }
    ],
    "constraints": [
      "1 <= node count <= 3000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxPathSum(self, root):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxPathSum(TreeNode root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxPathSum(TreeNode* root) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxPathSum = function(root) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 334,
    "id": "trie-prefix-search",
    "title": "Implement a Prefix Trie",
    "difficulty": "Medium",
    "topic": "Heaps & Tries",
    "description": "Implement a trie supporting insertion of words, exact word search and prefix search.",
    "examples": [
      {
        "input": "insert apple\nsearch apple\nsearch app\nstartsWith app",
        "output": "true false true"
      }
    ],
    "constraints": [
      "Words contain lowercase English letters"
    ],
    "starterCode": {
      "python": "class Solution:\n    def Trie(self, operations):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String[] Trie(String[] operations) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<string> Trie(vector<string> operations) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var Trie = function(operations) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 335,
    "id": "word-search-ii",
    "title": "Find Dictionary Words in a Grid",
    "difficulty": "Hard",
    "topic": "Heaps & Tries",
    "description": "Given a character grid and a list of words, return all dictionary words that can be formed by adjacent horizontal or vertical cells without reusing a cell.",
    "examples": [
      {
        "input": "4 4\nO A A N\nE T A E\nI H K R\nI F L V\n3\noath pea eat",
        "output": "eat oath"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 12"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findWords(self, board, words):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<String> findWords(char[][] board, String[] words) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<string> findWords(vector<vector<char>> board, vector<string> words) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var findWords = function(board, words) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 336,
    "id": "graph-bipartite",
    "title": "Check Whether a Graph Is Bipartite",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Determine whether an undirected graph's vertices can be divided into two groups so every edge connects different groups.",
    "examples": [
      {
        "input": "4 4\n0 1\n0 3\n1 2\n2 3",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= vertices <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isBipartite(self, graph):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isBipartite(int[][] graph) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isBipartite(vector<vector<int>> graph) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isBipartite = function(graph) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 337,
    "id": "shortest-path-unweighted",
    "title": "Shortest Path in an Unweighted Graph",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Find the minimum number of edges between a source and destination in an undirected unweighted graph. Return -1 if unreachable.",
    "examples": [
      {
        "input": "5 5\n0 1\n0 2\n1 3\n2 3\n3 4\n0 4",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= vertices <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def shortestPathUnweighted(self, n, edges, source, destination):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int shortestPathUnweighted(int n, int[][] edges, int source, int destination) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int shortestPathUnweighted(int n, vector<vector<int>> edges, int source, int destination) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var shortestPathUnweighted = function(n, edges, source, destination) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 338,
    "id": "minimum-spanning-tree-p338",
    "title": "Minimum Spanning Tree Cost",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given a connected weighted undirected graph, find the total weight of a minimum spanning tree.",
    "examples": [
      {
        "input": "4 5\n0 1 10\n0 2 6\n0 3 5\n1 3 15\n2 3 4",
        "output": "19"
      }
    ],
    "constraints": [
      "1 <= vertices <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minimumSpanningTree(self, n, edges):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minimumSpanningTree(int n, int[][] edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minimumSpanningTree(int n, vector<vector<int>> edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minimumSpanningTree = function(n, edges) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 339,
    "id": "alien-dictionary",
    "title": "Determine an Alien Alphabet Order",
    "difficulty": "Hard",
    "topic": "Graphs",
    "description": "A sorted list of words comes from an unknown alphabet. Infer a valid character ordering. Return an empty string if the ordering is impossible.",
    "examples": [
      {
        "input": "wrt\nwrf\ner\nett\nrftt",
        "output": "wertf"
      }
    ],
    "constraints": [
      "1 <= words.length <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def alienOrder(self, words):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String alienOrder(String[] words) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string alienOrder(vector<string> words) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var alienOrder = function(words) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 340,
    "id": "redundant-connection-p340",
    "title": "Find the Redundant Edge",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "An undirected tree has one additional edge. Return the edge whose removal makes the graph a tree again.",
    "examples": [
      {
        "input": "3\n1 2\n1 3\n2 3",
        "output": "2 3"
      }
    ],
    "constraints": [
      "3 <= vertices <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findRedundantConnection(self, edges):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] findRedundantConnection(int[][] edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> findRedundantConnection(vector<vector<int>> edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var findRedundantConnection = function(edges) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 341,
    "id": "surrounded-regions-p341",
    "title": "Capture Surrounded Regions",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "In a board of X and O, replace every O region completely surrounded by X with X. Border-connected O cells remain unchanged.",
    "examples": [
      {
        "input": "4 4\nX X X X\nX O O X\nX X O X\nX O X X",
        "output": "X X X X / X X X X / X X X X / X O X X"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 200"
    ],
    "starterCode": {
      "python": "class Solution:\n    def solve(self, board):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public void solve(char[][] board) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void solve(vector<vector<char>>& board) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n};\n",
      "javascript": "var solve = function(board) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Modify the input in-place.\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 342,
    "id": "pacific-atlantic-water-flow-p342",
    "title": "Water Flow to Two Oceans",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Return all cells from which water can flow to both the Pacific and Atlantic edges of a height grid. Water flows to equal or lower neighbouring cells.",
    "examples": [
      {
        "input": "2 2\n1 2\n4 3",
        "output": "[0,1] [1,0] [1,1]"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 200"
    ],
    "starterCode": {
      "python": "class Solution:\n    def pacificAtlantic(self, heights):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> pacificAtlantic(int[][] heights) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> pacificAtlantic(vector<vector<int>> heights) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var pacificAtlantic = function(heights) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 343,
    "id": "word-ladder-p343",
    "title": "Shortest Word Transformation",
    "difficulty": "Hard",
    "topic": "Graphs",
    "description": "Find the shortest transformation sequence from beginWord to endWord, changing one character at a time. Every intermediate word must be in the dictionary.",
    "examples": [
      {
        "input": "hit\ncog\nhot dot dog lot log cog",
        "output": "5"
      }
    ],
    "constraints": [
      "1 <= dictionary size <= 5000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def ladderLength(self, beginWord, endWord, wordList):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int ladderLength(String beginWord, String endWord, List<String> wordList) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int ladderLength(string beginWord, string endWord, vector<string> wordList) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var ladderLength = function(beginWord, endWord, wordList) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 344,
    "id": "clone-graph-p344",
    "title": "Clone an Undirected Graph",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Create a deep copy of a connected undirected graph. Each node contains a value and a list of neighbours.",
    "examples": [
      {
        "input": "Adjacency list: [[2,4],[1,3],[2,4],[1,3]]",
        "output": "Equivalent cloned graph"
      }
    ],
    "constraints": [
      "1 <= nodes <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def cloneGraph(self, node):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public Node cloneGraph(Node node) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    Node* cloneGraph(Node* node) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var cloneGraph = function(node) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 345,
    "id": "all-paths-source-target-p345",
    "title": "All Paths from Source to Target",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Return all possible paths from node 0 to node n-1 in a directed acyclic graph.",
    "examples": [
      {
        "input": "4\n1 2\n3\n3\n",
        "output": "[0,1,3] [0,2,3]"
      }
    ],
    "constraints": [
      "2 <= node count <= 15"
    ],
    "starterCode": {
      "python": "class Solution:\n    def allPathsSourceTarget(self, graph):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> allPathsSourceTarget(int[][] graph) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> allPathsSourceTarget(vector<vector<int>> graph) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var allPathsSourceTarget = function(graph) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 346,
    "id": "dijkstra-shortest-path",
    "title": "Dijkstra's Shortest Paths",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given a weighted directed graph with non-negative edge weights and a source vertex, return the shortest distance to every vertex. Use -1 for unreachable vertices.",
    "examples": [
      {
        "input": "5 6\n0 1 4\n0 2 1\n2 1 2\n1 3 1\n2 3 5\n3 4 3\n0",
        "output": "0 3 1 4 7"
      }
    ],
    "constraints": [
      "1 <= vertices <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def dijkstra(self, n, edges, source):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] dijkstra(int n, int[][] edges, int source) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> dijkstra(int n, vector<vector<int>> edges, int source) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var dijkstra = function(n, edges, source) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 347,
    "id": "floyd-warshall",
    "title": "All-Pairs Shortest Paths",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given a weighted directed graph represented by a matrix, calculate the shortest distance between every pair of vertices. Use a large value for no direct edge.",
    "examples": [
      {
        "input": "3\n0 4 999\n999 0 2\n3 999 0",
        "output": "0 4 6 / 5 0 2 / 3 7 0"
      }
    ],
    "constraints": [
      "1 <= vertices <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def floydWarshall(self, distances):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[][] floydWarshall(int[][] distances) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0][0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> floydWarshall(vector<vector<int>> distances) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var floydWarshall = function(distances) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 348,
    "id": "bridges-in-graph",
    "title": "Find Critical Connections",
    "difficulty": "Hard",
    "topic": "Graphs",
    "description": "Find all edges in an undirected connected graph whose removal increases the number of connected components.",
    "examples": [
      {
        "input": "4 4\n0 1\n1 2\n2 0\n1 3",
        "output": "[1,3]"
      }
    ],
    "constraints": [
      "1 <= vertices <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def criticalConnections(self, n, connections):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> criticalConnections(int n, List<List<Integer>> connections) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> criticalConnections(int n, vector<vector<int>> connections) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var criticalConnections = function(n, connections) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 349,
    "id": "strongly-connected-components",
    "title": "Count Strongly Connected Components",
    "difficulty": "Hard",
    "topic": "Graphs",
    "description": "Given a directed graph, count the strongly connected components using an algorithm such as Kosaraju's or Tarjan's.",
    "examples": [
      {
        "input": "5 5\n0 1\n1 2\n2 0\n1 3\n3 4",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= vertices <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def countSCC(self, n, edges):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int countSCC(int n, int[][] edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int countSCC(int n, vector<vector<int>> edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var countSCC = function(n, edges) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 350,
    "id": "minimum-height-trees-p350",
    "title": "Find Minimum Height Tree Roots",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Given an undirected tree, return all root labels that produce a tree of minimum possible height.",
    "examples": [
      {
        "input": "4 3\n1 0\n1 2\n1 3",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= vertices <= 20000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findMinHeightTrees(self, n, edges):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> findMinHeightTrees(int n, int[][] edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> findMinHeightTrees(int n, vector<vector<int>> edges) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var findMinHeightTrees = function(n, edges) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 351,
    "id": "unique-paths-three",
    "title": "Count Unique Grid Paths",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Count paths from the top-left to bottom-right of a grid while visiting every non-obstacle cell exactly once.",
    "examples": [
      {
        "input": "3 4\n1 0 0 0\n0 0 0 0\n0 0 2 -1",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 20"
    ],
    "starterCode": {
      "python": "class Solution:\n    def uniquePathsIII(self, grid):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int uniquePathsIII(int[][] grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int uniquePathsIII(vector<vector<int>> grid) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var uniquePathsIII = function(grid) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 352,
    "id": "longest-valid-parentheses",
    "title": "Longest Valid Parentheses",
    "difficulty": "Hard",
    "topic": "Dynamic Programming",
    "description": "Return the length of the longest contiguous substring containing correctly matched parentheses.",
    "examples": [
      {
        "input": ")()())",
        "output": "4"
      }
    ],
    "constraints": [
      "0 <= string.length <= 30000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def longestValidParentheses(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int longestValidParentheses(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int longestValidParentheses(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var longestValidParentheses = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": ")()())",
        "expectedOutput": "4"
      },
      {
        "input": "(()",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 353,
    "id": "maximal-square",
    "title": "Largest Square of Ones",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Given a binary matrix, find the area of the largest square containing only 1s.",
    "examples": [
      {
        "input": "4 5\n1 0 1 0 0\n1 0 1 1 1\n1 1 1 1 1\n1 0 0 1 0",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 300"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maximalSquare(self, matrix):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maximalSquare(char[][] matrix) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maximalSquare(vector<vector<char>> matrix) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maximalSquare = function(matrix) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 354,
    "id": "maximal-rectangle",
    "title": "Largest Rectangle of Ones",
    "difficulty": "Hard",
    "topic": "Dynamic Programming",
    "description": "Find the largest rectangle containing only 1s in a binary matrix.",
    "examples": [
      {
        "input": "2 3\n1 0 1\n1 1 1",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 200"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maximalRectangle(self, matrix):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maximalRectangle(char[][] matrix) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maximalRectangle(vector<vector<char>> matrix) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maximalRectangle = function(matrix) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 355,
    "id": "interleaving-string",
    "title": "Interleaving String",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Determine whether a third string can be formed by interleaving two strings while preserving the order of characters in each.",
    "examples": [
      {
        "input": "aabcc\ndbca\naadbbcbcac",
        "output": "true"
      }
    ],
    "constraints": [
      "0 <= string lengths <= 100"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isInterleave(self, s1, s2, s3):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isInterleave(String s1, String s2, String s3) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isInterleave(string s1, string s2, string s3) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isInterleave = function(s1, s2, s3) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "aabcc\ndbca\naadbbcbcac",
        "expectedOutput": "true"
      },
      {
        "input": "aabcc\ndbca\naadbbbaccc",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 356,
    "id": "distinct-subsequences",
    "title": "Count Distinct Subsequences",
    "difficulty": "Hard",
    "topic": "Dynamic Programming",
    "description": "Count how many distinct subsequences of string s equal string t.",
    "examples": [
      {
        "input": "rabbbit\nrabbit",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= string lengths <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def numDistinct(self, s, t):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int numDistinct(String s, String t) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int numDistinct(string s, string t) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var numDistinct = function(s, t) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "rabbbit\nrabbit",
        "expectedOutput": "3"
      },
      {
        "input": "babgbag\nbag",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "problemNumber": 357,
    "id": "stock-with-cooldown",
    "title": "Stock Trading with Cooldown",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "You may buy and sell stocks multiple times, but after selling you must wait one day before buying again. Maximize profit.",
    "examples": [
      {
        "input": "1 2 3 0 2",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= prices.length <= 5000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxProfitCooldown(self, prices):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxProfitCooldown(int[] prices) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxProfitCooldown(vector<int> prices) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxProfitCooldown = function(prices) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 0 2",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "problemNumber": 358,
    "id": "stock-with-transaction-fee",
    "title": "Stock Trading with a Transaction Fee",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Maximize stock trading profit when each completed transaction incurs a fixed fee.",
    "examples": [
      {
        "input": "1 3 2 8 4 9\n2",
        "output": "8"
      }
    ],
    "constraints": [
      "1 <= prices.length <= 50000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxProfitWithFee(self, prices, fee):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxProfitWithFee(int[] prices, int fee) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxProfitWithFee(vector<int> prices, int fee) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxProfitWithFee = function(prices, fee) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 3 2 8 4 9\n2",
        "expectedOutput": "8"
      }
    ]
  },
  {
    "problemNumber": 359,
    "id": "stock-at-most-two-transactions",
    "title": "Stock Trading with Two Transactions",
    "difficulty": "Hard",
    "topic": "Dynamic Programming",
    "description": "Find the maximum profit from at most two buy-sell stock transactions. You must sell before buying again.",
    "examples": [
      {
        "input": "3 3 5 0 0 3 1 4",
        "output": "6"
      }
    ],
    "constraints": [
      "1 <= prices.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maxProfitTwoTransactions(self, prices):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maxProfitTwoTransactions(int[] prices) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxProfitTwoTransactions(vector<int> prices) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maxProfitTwoTransactions = function(prices) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 3 5 0 0 3 1 4",
        "expectedOutput": "6"
      }
    ]
  },
  {
    "problemNumber": 360,
    "id": "longest-arithmetic-subsequence",
    "title": "Longest Arithmetic Subsequence",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Return the length of the longest subsequence in which the difference between consecutive values is constant.",
    "examples": [
      {
        "input": "3 6 9 12",
        "output": "4"
      }
    ],
    "constraints": [
      "2 <= array.length <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def longestArithSeqLength(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int longestArithSeqLength(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int longestArithSeqLength(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var longestArithSeqLength = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 6 9 12",
        "expectedOutput": "4"
      },
      {
        "input": "9 4 7 2 10",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "problemNumber": 361,
    "id": "minimum-falling-path-sum",
    "title": "Minimum Falling Path Sum",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Find the minimum sum of a path from the top row to the bottom row of a square matrix. Each step may move down-left, down or down-right.",
    "examples": [
      {
        "input": "2\n2 1\n3 4",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= matrix size <= 200"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minFallingPathSum(self, matrix):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minFallingPathSum(int[][] matrix) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minFallingPathSum(vector<vector<int>> matrix) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minFallingPathSum = function(matrix) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 362,
    "id": "delete-and-earn",
    "title": "Delete and Earn",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Choosing a value earns that many points times its frequency, but removes every value one less and one greater. Maximize the score.",
    "examples": [
      {
        "input": "3 4 2",
        "output": "6"
      }
    ],
    "constraints": [
      "1 <= array.length <= 20000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def deleteAndEarn(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int deleteAndEarn(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int deleteAndEarn(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var deleteAndEarn = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 4 2",
        "expectedOutput": "6"
      },
      {
        "input": "2 2 3 3 3 4",
        "expectedOutput": "9"
      }
    ]
  },
  {
    "problemNumber": 363,
    "id": "integer-break",
    "title": "Maximum Product from Integer Break",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Split an integer n into at least two positive integers and maximize the product of the parts.",
    "examples": [
      {
        "input": "10",
        "output": "36"
      }
    ],
    "constraints": [
      "2 <= n <= 58"
    ],
    "starterCode": {
      "python": "class Solution:\n    def integerBreak(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int integerBreak(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int integerBreak(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var integerBreak = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "10",
        "expectedOutput": "36"
      },
      {
        "input": "2",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 364,
    "id": "perfect-squares",
    "title": "Minimum Perfect Squares",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Find the least number of perfect square numbers whose sum is n.",
    "examples": [
      {
        "input": "12",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= n <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def numSquares(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int numSquares(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int numSquares(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var numSquares = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "12",
        "expectedOutput": "3"
      },
      {
        "input": "13",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 365,
    "id": "minimum-cost-tree-leaves",
    "title": "Minimum Cost Tree from Leaf Values",
    "difficulty": "Medium",
    "topic": "Dynamic Programming",
    "description": "Build a binary tree whose leaves appear in the given order. Each non-leaf node equals the product of the largest leaf in its left and right subtrees. Minimize the sum of non-leaf values.",
    "examples": [
      {
        "input": "6 2 4",
        "output": "32"
      }
    ],
    "constraints": [
      "2 <= array.length <= 40"
    ],
    "starterCode": {
      "python": "class Solution:\n    def mctFromLeafValues(self, arr):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int mctFromLeafValues(int[] arr) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int mctFromLeafValues(vector<int> arr) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var mctFromLeafValues = function(arr) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "6 2 4",
        "expectedOutput": "32"
      }
    ]
  },
  {
    "problemNumber": 366,
    "id": "minimum-number-refueling-stops",
    "title": "Minimum Refueling Stops",
    "difficulty": "Hard",
    "topic": "Greedy",
    "description": "A vehicle starts with some fuel and must travel to a target distance. Given fuel stations, find the minimum stops required to reach the target, or -1 if impossible.",
    "examples": [
      {
        "input": "100\n10\n10 60\n20 30\n30 30\n60 40",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= station count <= 500"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minRefuelStops(self, target, startFuel, stations):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minRefuelStops(int target, int startFuel, int[][] stations) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minRefuelStops(int target, int startFuel, vector<vector<int>> stations) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minRefuelStops = function(target, startFuel, stations) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 367,
    "id": "task-scheduler-p367",
    "title": "Schedule Tasks with Cooling Time",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Given tasks represented by uppercase letters and a cooldown n, find the minimum time units needed to complete all tasks.",
    "examples": [
      {
        "input": "A A A B B B\n2",
        "output": "8"
      }
    ],
    "constraints": [
      "1 <= tasks.length <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def leastInterval(self, tasks, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int leastInterval(char[] tasks, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int leastInterval(vector<char> tasks, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var leastInterval = function(tasks, n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "A A A B B B\n2",
        "expectedOutput": "8"
      },
      {
        "input": "A A A B B B\n0",
        "expectedOutput": "6"
      }
    ]
  },
  {
    "problemNumber": 368,
    "id": "partition-labels-p368",
    "title": "Partition Labels",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Split a string into as many parts as possible so each character appears in at most one part. Return the part lengths.",
    "examples": [
      {
        "input": "ababcbacadefegdehijhklij",
        "output": "9 7 8"
      }
    ],
    "constraints": [
      "1 <= string.length <= 500"
    ],
    "starterCode": {
      "python": "class Solution:\n    def partitionLabels(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> partitionLabels(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> partitionLabels(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var partitionLabels = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "ababcbacadefegdehijhklij",
        "expectedOutput": "9 7 8"
      }
    ]
  },
  {
    "problemNumber": 369,
    "id": "queue-reconstruction",
    "title": "Reconstruct a Queue",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Each person is represented by height and the number of people at least as tall standing before them. Reconstruct a valid queue.",
    "examples": [
      {
        "input": "7\n7 0\n4 4\n7 1\n5 0\n6 1\n5 2\n4 3",
        "output": "5 0 / 7 0 / 5 2 / 6 1 / 4 4 / 7 1 / 4 3"
      }
    ],
    "constraints": [
      "1 <= people.length <= 2000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def reconstructQueue(self, people):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[][] reconstructQueue(int[][] people) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0][0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> reconstructQueue(vector<vector<int>> people) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var reconstructQueue = function(people) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 370,
    "id": "non-overlapping-intervals-p370",
    "title": "Remove Minimum Overlapping Intervals",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Remove the minimum number of intervals so that the remaining intervals do not overlap.",
    "examples": [
      {
        "input": "1 2\n2 3\n3 4\n1 3",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= interval count <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def eraseOverlapIntervals(self, intervals):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int eraseOverlapIntervals(int[][] intervals) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int eraseOverlapIntervals(vector<vector<int>> intervals) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var eraseOverlapIntervals = function(intervals) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 2\n2 3\n3 4\n1 3",
        "expectedOutput": "1"
      },
      {
        "input": "1 2\n1 2\n1 2",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 371,
    "id": "minimum-arrows-balloons",
    "title": "Minimum Arrows to Burst Balloons",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Each balloon is an interval on a horizontal axis. Find the minimum number of vertical arrows needed to burst all balloons.",
    "examples": [
      {
        "input": "10 16\n2 8\n1 6\n7 12",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= balloon count <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def findMinArrowShots(self, points):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int findMinArrowShots(int[][] points) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findMinArrowShots(vector<vector<int>> points) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var findMinArrowShots = function(points) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "10 16\n2 8\n1 6\n7 12",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 372,
    "id": "gas-station-circuit-proof",
    "title": "Find a Valid Circular Start",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Given equal-length fuel and cost arrays, find an index from which a vehicle can complete a circular route. Return -1 if no start exists.",
    "examples": [
      {
        "input": "2 3 4\n3 4 3",
        "output": "-1"
      }
    ],
    "constraints": [
      "1 <= station count <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def canCompleteCircuit(self, gas, cost):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int canCompleteCircuit(int[] gas, int[] cost) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int canCompleteCircuit(vector<int> gas, vector<int> cost) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var canCompleteCircuit = function(gas, cost) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 3 4\n3 4 3",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "problemNumber": 373,
    "id": "minimum-cost-connect-points",
    "title": "Minimum Cost to Connect All Points",
    "difficulty": "Medium",
    "topic": "Graphs",
    "description": "Connect every 2D point so the total Manhattan distance of the chosen connections is minimized.",
    "examples": [
      {
        "input": "5\n0 0\n2 2\n3 10\n5 2\n7 0",
        "output": "20"
      }
    ],
    "constraints": [
      "1 <= points.length <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minCostConnectPoints(self, points):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minCostConnectPoints(int[][] points) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minCostConnectPoints(vector<vector<int>> points) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minCostConnectPoints = function(points) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 374,
    "id": "minimum-increment-unique",
    "title": "Minimum Increments for Unique Values",
    "difficulty": "Medium",
    "topic": "Greedy",
    "description": "Increment array elements by one as many times as needed so all values become unique. Return the minimum number of increments.",
    "examples": [
      {
        "input": "3 2 1 2 1 7",
        "output": "6"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def minIncrementForUnique(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int minIncrementForUnique(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minIncrementForUnique(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var minIncrementForUnique = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 2 1 2 1 7",
        "expectedOutput": "6"
      }
    ]
  },
  {
    "problemNumber": 375,
    "id": "maximum-units-on-truck",
    "title": "Maximum Units on a Truck",
    "difficulty": "Easy",
    "topic": "Greedy",
    "description": "Each box type has a number of boxes and units per box. Load at most truckSize boxes to maximize total units.",
    "examples": [
      {
        "input": "3\n1 3\n2 2\n3 1\n4",
        "output": "8"
      }
    ],
    "constraints": [
      "1 <= box type count <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def maximumUnits(self, boxTypes, truckSize):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int maximumUnits(int[][] boxTypes, int truckSize) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maximumUnits(vector<vector<int>> boxTypes, int truckSize) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var maximumUnits = function(boxTypes, truckSize) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 376,
    "id": "power-of-two",
    "title": "Check for a Power of Two",
    "difficulty": "Easy",
    "topic": "Math & Miscellaneous",
    "description": "Determine whether a positive integer is an exact power of two.",
    "examples": [
      {
        "input": "16",
        "output": "true"
      }
    ],
    "constraints": [
      "-2147483648 <= n <= 2147483647"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isPowerOfTwo(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isPowerOfTwo(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isPowerOfTwo(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isPowerOfTwo = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "16",
        "expectedOutput": "true"
      },
      {
        "input": "18",
        "expectedOutput": "false"
      },
      {
        "input": "1",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "problemNumber": 377,
    "id": "power-of-three",
    "title": "Check for a Power of Three",
    "difficulty": "Easy",
    "topic": "Math & Miscellaneous",
    "description": "Determine whether a positive integer can be expressed as 3 raised to a non-negative integer power.",
    "examples": [
      {
        "input": "27",
        "output": "true"
      }
    ],
    "constraints": [
      "-2147483648 <= n <= 2147483647"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isPowerOfThree(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isPowerOfThree(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isPowerOfThree(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isPowerOfThree = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "27",
        "expectedOutput": "true"
      },
      {
        "input": "45",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 378,
    "id": "reverse-bits",
    "title": "Reverse the Bits of an Integer",
    "difficulty": "Easy",
    "topic": "Bit Manipulation",
    "description": "Reverse the order of all 32 bits of an unsigned 32-bit integer and return the resulting unsigned value.",
    "examples": [
      {
        "input": "43261596",
        "output": "964176192"
      }
    ],
    "constraints": [
      "Input is an unsigned 32-bit integer"
    ],
    "starterCode": {
      "python": "class Solution:\n    def reverseBits(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public long reverseBits(long n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0L;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    uint32_t reverseBits(uint32_t n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var reverseBits = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "43261596",
        "expectedOutput": "964176192"
      },
      {
        "input": "0",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 379,
    "id": "hamming-distance",
    "title": "Hamming Distance",
    "difficulty": "Easy",
    "topic": "Bit Manipulation",
    "description": "Return the number of bit positions at which two non-negative integers have different binary digits.",
    "examples": [
      {
        "input": "1 4",
        "output": "2"
      }
    ],
    "constraints": [
      "0 <= x, y <= 2147483647"
    ],
    "starterCode": {
      "python": "class Solution:\n    def hammingDistance(self, x, y):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int hammingDistance(int x, int y) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int hammingDistance(int x, int y) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var hammingDistance = function(x, y) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "1 4",
        "expectedOutput": "2"
      },
      {
        "input": "3 1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 380,
    "id": "sum-without-plus",
    "title": "Add Two Integers Without Plus",
    "difficulty": "Medium",
    "topic": "Bit Manipulation",
    "description": "Calculate the sum of two integers without using the + or - operators.",
    "examples": [
      {
        "input": "2 3",
        "output": "5"
      }
    ],
    "constraints": [
      "-1000 <= a, b <= 1000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def getSum(self, a, b):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int getSum(int a, int b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int getSum(int a, int b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var getSum = function(a, b) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 3",
        "expectedOutput": "5"
      },
      {
        "input": "-2 3",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "problemNumber": 381,
    "id": "single-number-iii",
    "title": "Find Two Unique Numbers",
    "difficulty": "Medium",
    "topic": "Bit Manipulation",
    "description": "Every integer appears exactly twice except for two integers. Return the two unique values.",
    "examples": [
      {
        "input": "1 2 1 3 2 5",
        "output": "3 5"
      }
    ],
    "constraints": [
      "2 <= array.length <= 30000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def singleNumberIII(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] singleNumberIII(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> singleNumberIII(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var singleNumberIII = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 1 3 2 5",
        "expectedOutput": "3 5"
      }
    ]
  },
  {
    "problemNumber": 382,
    "id": "counting-bits",
    "title": "Count Set Bits from Zero to N",
    "difficulty": "Easy",
    "topic": "Bit Manipulation",
    "description": "For every integer from 0 to n, return the number of set bits in its binary representation.",
    "examples": [
      {
        "input": "5",
        "output": "0 1 1 2 1 2"
      }
    ],
    "constraints": [
      "0 <= n <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def countBits(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] countBits(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> countBits(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var countBits = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "5",
        "expectedOutput": "0 1 1 2 1 2"
      },
      {
        "input": "2",
        "expectedOutput": "0 1 1"
      }
    ]
  },
  {
    "problemNumber": 383,
    "id": "add-binary-strings",
    "title": "Add Two Binary Strings",
    "difficulty": "Easy",
    "topic": "Bit Manipulation",
    "description": "Return the binary representation of the sum of two binary strings.",
    "examples": [
      {
        "input": "11\n1",
        "output": "100"
      }
    ],
    "constraints": [
      "1 <= string lengths <= 10000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def addBinary(self, a, b):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String addBinary(String a, String b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string addBinary(string a, string b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var addBinary = function(a, b) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "11\n1",
        "expectedOutput": "100"
      },
      {
        "input": "1010\n1011",
        "expectedOutput": "10101"
      }
    ]
  },
  {
    "problemNumber": 384,
    "id": "multiply-strings",
    "title": "Multiply Large Numbers as Strings",
    "difficulty": "Medium",
    "topic": "Math & Miscellaneous",
    "description": "Multiply two non-negative integers represented as strings without converting them directly into built-in numeric types.",
    "examples": [
      {
        "input": "123\n456",
        "output": "56088"
      }
    ],
    "constraints": [
      "1 <= number string length <= 200"
    ],
    "starterCode": {
      "python": "class Solution:\n    def multiply(self, num1, num2):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String multiply(String num1, String num2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string multiply(string num1, string num2) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var multiply = function(num1, num2) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "123\n456",
        "expectedOutput": "56088"
      },
      {
        "input": "0\n52",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 385,
    "id": "integer-to-roman-p385",
    "title": "Convert an Integer to Roman Numerals",
    "difficulty": "Medium",
    "topic": "Math & Miscellaneous",
    "description": "Convert an integer between 1 and 3999 into its standard Roman numeral representation.",
    "examples": [
      {
        "input": "1994",
        "output": "MCMXCIV"
      }
    ],
    "constraints": [
      "1 <= number <= 3999"
    ],
    "starterCode": {
      "python": "class Solution:\n    def intToRoman(self, num):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String intToRoman(int num) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string intToRoman(int num) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var intToRoman = function(num) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "1994",
        "expectedOutput": "MCMXCIV"
      },
      {
        "input": "58",
        "expectedOutput": "LVIII"
      }
    ]
  },
  {
    "problemNumber": 386,
    "id": "roman-to-integer-p386",
    "title": "Convert Roman Numerals to Integer",
    "difficulty": "Easy",
    "topic": "Math & Miscellaneous",
    "description": "Convert a valid Roman numeral string into its integer value.",
    "examples": [
      {
        "input": "MCMXCIV",
        "output": "1994"
      }
    ],
    "constraints": [
      "1 <= numeral.length <= 15"
    ],
    "starterCode": {
      "python": "class Solution:\n    def romanToInt(self, s):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int romanToInt(String s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int romanToInt(string s) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var romanToInt = function(s) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "MCMXCIV",
        "expectedOutput": "1994"
      },
      {
        "input": "LVIII",
        "expectedOutput": "58"
      }
    ]
  },
  {
    "problemNumber": 387,
    "id": "excel-column-number",
    "title": "Excel Column Number",
    "difficulty": "Easy",
    "topic": "Math & Miscellaneous",
    "description": "Convert an Excel-style column label such as A, Z or AA into its corresponding positive integer.",
    "examples": [
      {
        "input": "AB",
        "output": "28"
      }
    ],
    "constraints": [
      "1 <= label.length <= 7"
    ],
    "starterCode": {
      "python": "class Solution:\n    def titleToNumber(self, columnTitle):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int titleToNumber(String columnTitle) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int titleToNumber(string columnTitle) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var titleToNumber = function(columnTitle) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "AB",
        "expectedOutput": "28"
      },
      {
        "input": "ZY",
        "expectedOutput": "701"
      }
    ]
  },
  {
    "problemNumber": 388,
    "id": "excel-column-title",
    "title": "Excel Column Title",
    "difficulty": "Easy",
    "topic": "Math & Miscellaneous",
    "description": "Convert a positive integer into its corresponding Excel-style column label.",
    "examples": [
      {
        "input": "28",
        "output": "AB"
      }
    ],
    "constraints": [
      "1 <= number <= 2147483647"
    ],
    "starterCode": {
      "python": "class Solution:\n    def convertToTitle(self, columnNumber):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return \"\"\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public String convertToTitle(int columnNumber) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string convertToTitle(int columnNumber) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return \"\";\n    }\n};\n",
      "javascript": "var convertToTitle = function(columnNumber) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return \"\";\n};\n"
    },
    "testCases": [
      {
        "input": "28",
        "expectedOutput": "AB"
      },
      {
        "input": "701",
        "expectedOutput": "ZY"
      }
    ]
  },
  {
    "problemNumber": 389,
    "id": "happy-number",
    "title": "Check for a Happy Number",
    "difficulty": "Easy",
    "topic": "Math & Miscellaneous",
    "description": "Repeatedly replace a number with the sum of the squares of its digits. Determine whether this process eventually reaches 1.",
    "examples": [
      {
        "input": "19",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= n <= 2147483647"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isHappy(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isHappy(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isHappy(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isHappy = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "19",
        "expectedOutput": "true"
      },
      {
        "input": "2",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 390,
    "id": "gcd-lcm",
    "title": "Calculate GCD and LCM",
    "difficulty": "Easy",
    "topic": "Math & Miscellaneous",
    "description": "Given two positive integers, calculate their greatest common divisor and least common multiple.",
    "examples": [
      {
        "input": "12 18",
        "output": "6 36"
      }
    ],
    "constraints": [
      "1 <= a, b <= 1000000000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def gcdAndLcm(self, a, b):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public long[] gcdAndLcm(long a, long b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return null;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<long long> gcdAndLcm(long long a, long long b) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var gcdAndLcm = function(a, b) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return null;\n};\n"
    },
    "testCases": [
      {
        "input": "12 18",
        "expectedOutput": "6 36"
      },
      {
        "input": "7 5",
        "expectedOutput": "1 35"
      }
    ]
  },
  {
    "problemNumber": 391,
    "id": "sieve-prime-count",
    "title": "Count Prime Numbers",
    "difficulty": "Medium",
    "topic": "Math & Miscellaneous",
    "description": "Count how many prime numbers are strictly less than n.",
    "examples": [
      {
        "input": "10",
        "output": "4"
      }
    ],
    "constraints": [
      "0 <= n <= 5000000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def countPrimes(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int countPrimes(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int countPrimes(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var countPrimes = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "10",
        "expectedOutput": "4"
      },
      {
        "input": "0",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "problemNumber": 392,
    "id": "prime-factorization",
    "title": "Prime Factorization",
    "difficulty": "Medium",
    "topic": "Math & Miscellaneous",
    "description": "Return the prime factors of a positive integer in non-decreasing order, including repeated factors.",
    "examples": [
      {
        "input": "84",
        "output": "2 2 3 7"
      }
    ],
    "constraints": [
      "2 <= n <= 1000000000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def primeFactors(self, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> primeFactors(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> primeFactors(int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var primeFactors = function(n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "84",
        "expectedOutput": "2 2 3 7"
      },
      {
        "input": "13",
        "expectedOutput": "13"
      }
    ]
  },
  {
    "problemNumber": 393,
    "id": "fast-power",
    "title": "Calculate Power Efficiently",
    "difficulty": "Medium",
    "topic": "Math & Miscellaneous",
    "description": "Calculate x raised to the integer power n using an efficient exponentiation method. Assume the result fits the expected numeric range.",
    "examples": [
      {
        "input": "2 10",
        "output": "1024"
      }
    ],
    "constraints": [
      "-100 <= x <= 100",
      "-2147483648 <= n <= 2147483647"
    ],
    "starterCode": {
      "python": "class Solution:\n    def myPow(self, x, n):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0.0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public double myPow(double x, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0.0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    double myPow(double x, int n) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0.0;\n    }\n};\n",
      "javascript": "var myPow = function(x, n) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "2 10",
        "expectedOutput": "1024"
      },
      {
        "input": "2 -2",
        "expectedOutput": "0.25"
      }
    ]
  },
  {
    "problemNumber": 394,
    "id": "palindrome-number",
    "title": "Check an Integer Palindrome",
    "difficulty": "Easy",
    "topic": "Math & Miscellaneous",
    "description": "Determine whether an integer reads the same forward and backward. Negative numbers are not palindromes.",
    "examples": [
      {
        "input": "121",
        "output": "true"
      }
    ],
    "constraints": [
      "-2147483648 <= x <= 2147483647"
    ],
    "starterCode": {
      "python": "class Solution:\n    def isPalindromeNumber(self, x):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return False\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public boolean isPalindromeNumber(int x) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isPalindromeNumber(int x) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return false;\n    }\n};\n",
      "javascript": "var isPalindromeNumber = function(x) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return false;\n};\n"
    },
    "testCases": [
      {
        "input": "121",
        "expectedOutput": "true"
      },
      {
        "input": "-121",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "problemNumber": 395,
    "id": "spiral-matrix",
    "title": "Spiral Matrix Traversal",
    "difficulty": "Medium",
    "topic": "Arrays & Hashing",
    "description": "Return all elements of a matrix in clockwise spiral order, starting from the top-left corner.",
    "examples": [
      {
        "input": "3 3\n1 2 3\n4 5 6\n7 8 9",
        "output": "1 2 3 6 9 8 7 4 5"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 10"
    ],
    "starterCode": {
      "python": "class Solution:\n    def spiralOrder(self, matrix):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> spiralOrder(int[][] matrix) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> spiralOrder(vector<vector<int>> matrix) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var spiralOrder = function(matrix) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 396,
    "id": "rotate-image",
    "title": "Rotate a Matrix by 90 Degrees",
    "difficulty": "Medium",
    "topic": "Arrays & Hashing",
    "description": "Rotate an n by n matrix 90 degrees clockwise in-place.",
    "examples": [
      {
        "input": "3\n1 2 3\n4 5 6\n7 8 9",
        "output": "7 4 1 / 8 5 2 / 9 6 3"
      }
    ],
    "constraints": [
      "1 <= n <= 20"
    ],
    "starterCode": {
      "python": "class Solution:\n    def rotate(self, matrix):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public void rotate(int[][] matrix) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void rotate(vector<vector<int>>& matrix) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n};\n",
      "javascript": "var rotate = function(matrix) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Modify the input in-place.\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 397,
    "id": "set-matrix-zeroes",
    "title": "Set Matrix Rows and Columns to Zero",
    "difficulty": "Medium",
    "topic": "Arrays & Hashing",
    "description": "If a matrix cell is zero, set its entire row and column to zero. Perform the operation in-place.",
    "examples": [
      {
        "input": "3 3\n1 1 1\n1 0 1\n1 1 1",
        "output": "1 0 1 / 0 0 0 / 1 0 1"
      }
    ],
    "constraints": [
      "1 <= rows, columns <= 200"
    ],
    "starterCode": {
      "python": "class Solution:\n    def setZeroes(self, matrix):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        pass\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public void setZeroes(int[][] matrix) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void setZeroes(vector<vector<int>>& matrix) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Modify the input in-place.\n    }\n};\n",
      "javascript": "var setZeroes = function(matrix) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Modify the input in-place.\n};\n"
    },
    "testCases": []
  },
  {
    "problemNumber": 398,
    "id": "rotate-array-p398",
    "title": "Rotate an Array",
    "difficulty": "Medium",
    "topic": "Arrays & Hashing",
    "description": "Rotate an array to the right by k positions. Modify the array in-place.",
    "examples": [
      {
        "input": "1 2 3 4 5 6 7\n3",
        "output": "5 6 7 1 2 3 4"
      }
    ],
    "constraints": [
      "1 <= array.length <= 100000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def rotateArray(self, nums, k):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int[] rotateArray(int[] nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new int[0];\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> rotateArray(vector<int> nums, int k) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var rotateArray = function(nums, k) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "1 2 3 4 5 6 7\n3",
        "expectedOutput": "5 6 7 1 2 3 4"
      },
      {
        "input": "-1 -100 3 99\n2",
        "expectedOutput": "3 99 -1 -100"
      }
    ]
  },
  {
    "problemNumber": 399,
    "id": "majority-element-p399",
    "title": "Find the Majority Element",
    "difficulty": "Easy",
    "topic": "Arrays & Hashing",
    "description": "Find the element that appears more than half the time in the array. A majority element is guaranteed to exist.",
    "examples": [
      {
        "input": "3 2 3",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= array.length <= 50000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def majorityElement(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return 0\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public int majorityElement(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int majorityElement(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return 0;\n    }\n};\n",
      "javascript": "var majorityElement = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return 0;\n};\n"
    },
    "testCases": [
      {
        "input": "3 2 3",
        "expectedOutput": "3"
      },
      {
        "input": "2 2 1 1 1 2 2",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "problemNumber": 400,
    "id": "majority-element-n-over-three",
    "title": "Find Elements Appearing More Than N/3 Times",
    "difficulty": "Medium",
    "topic": "Arrays & Hashing",
    "description": "Return all values that appear more than floor(n/3) times in the array. The result contains at most two values.",
    "examples": [
      {
        "input": "3 2 3",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= array.length <= 50000"
    ],
    "starterCode": {
      "python": "class Solution:\n    def majorityElementN3(self, nums):\n        # Write your solution here.\n        # Consider the constraints and edge cases in the problem statement.\n        return []\n",
      "java": "import java.util.*;\n\nclass Solution {\n    public List<Integer> majorityElementN3(int[] nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return new ArrayList<>();\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> majorityElementN3(vector<int> nums) {\n        // Write your solution here.\n        // Consider the constraints and edge cases in the problem statement.\n        // Return the required result.\n        return {};\n    }\n};\n",
      "javascript": "var majorityElementN3 = function(nums) {\n    // Write your solution here.\n    // Consider the constraints and edge cases in the problem statement.\n    // Return the required result.\n    return [];\n};\n"
    },
    "testCases": [
      {
        "input": "3 2 3",
        "expectedOutput": "3"
      },
      {
        "input": "1 2",
        "expectedOutput": "1 2"
      }
    ]
  }
];
 
export const PROBLEMS = problems;
export default problems;
