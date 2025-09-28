import React, { useState } from "react";

const roadmap = [
  {
    month: "Month 1 - Basics & Foundations",
    weeks: [
      {
        week: "Week 1: Programming Fundamentals",
        problems: [
          { title: "Factorial using Recursion", url: "https://leetcode.com/problems/factorial-trailing-zeroes/" },
          { title: "Fibonacci Number", url: "https://leetcode.com/problems/fibonacci-number/" },
          { title: "GCD & LCM", url: "https://www.geeksforgeeks.org/program-to-find-gcd-or-hcf-of-two-numbers/" },
          { title: "Prime Check", url: "https://leetcode.com/problems/prime-number-of-set-bits-in-binary-representation/" },
          { title: "Reverse a Number", url: "https://leetcode.com/problems/reverse-integer/" },
        ],
      },
      {
        week: "Week 2: Arrays",
        problems: [
          { title: "Reverse Array", url: "https://leetcode.com/problems/reverse-string/" },
          { title: "Find Max & Min", url: "https://practice.geeksforgeeks.org/problems/find-minimum-and-maximum-element-in-an-array4428/1" },
          { title: "Two Sum", url: "https://leetcode.com/problems/two-sum/" },
          { title: "Rotate Array by K", url: "https://leetcode.com/problems/rotate-array/" },
          { title: "Merge Two Sorted Arrays", url: "https://leetcode.com/problems/merge-sorted-array/" },
        ],
      },
      {
        week: "Week 3: Strings",
        problems: [
          { title: "Reverse String", url: "https://leetcode.com/problems/reverse-string/" },
          { title: "Palindrome Check", url: "https://leetcode.com/problems/palindrome-number/" },
          { title: "Count Vowels/Consonants", url: "https://www.geeksforgeeks.org/program-count-vowels-characters-string/" },
          { title: "Remove Duplicates from String", url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/" },
          { title: "Longest Substring Without Repeating Characters", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
        ],
      },
      {
        week: "Week 4: Sorting & Searching",
        problems: [
          { title: "Search Element in Sorted Array", url: "https://leetcode.com/problems/binary-search/" },
          { title: "Find First and Last Occurrence", url: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
          { title: "Square Root Using Binary Search", url: "https://leetcode.com/problems/sqrtx/" },
          { title: "Peak Element", url: "https://leetcode.com/problems/find-peak-element/" },
          { title: "Bubble Sort Implementation", url: "https://www.geeksforgeeks.org/bubble-sort/" },
        ],
      },
    ],
  },
  {
    month: "Month 2 - Core DSA",
    weeks: [
      {
        week: "Week 5: Stack",
        problems: [
          { title: "Implement Stack", url: "https://www.geeksforgeeks.org/stack-data-structure/" },
          { title: "Balanced Parentheses", url: "https://leetcode.com/problems/valid-parentheses/" },
          { title: "Infix to Postfix", url: "https://www.geeksforgeeks.org/stack-set-2-infix-to-postfix/" },
          { title: "Postfix Evaluation", url: "https://www.geeksforgeeks.org/stack-set-4-evaluation-postfix-expression/" },
          { title: "Next Greater Element", url: "https://leetcode.com/problems/next-greater-element-i/" },
        ],
      },
      {
        week: "Week 6: Queue",
        problems: [
          { title: "Implement Queue", url: "https://www.geeksforgeeks.org/queue-set-1introduction-and-array-implementation/" },
          { title: "Queue Using Two Stacks", url: "https://leetcode.com/problems/implement-queue-using-stacks/" },
          { title: "Circular Queue", url: "https://www.geeksforgeeks.org/circular-queue-set-1-introduction-array-implementation/" },
          { title: "Sliding Window Maximum", url: "https://leetcode.com/problems/sliding-window-maximum/" },
          { title: "Rotten Oranges", url: "https://leetcode.com/problems/rotting-oranges/" },
        ],
      },
      {
        week: "Week 7: Linked List",
        problems: [
          { title: "Reverse Linked List", url: "https://leetcode.com/problems/reverse-linked-list/" },
          { title: "Detect Cycle", url: "https://leetcode.com/problems/linked-list-cycle/" },
          { title: "Merge Two Sorted Linked Lists", url: "https://leetcode.com/problems/merge-two-sorted-lists/" },
          { title: "Middle of Linked List", url: "https://leetcode.com/problems/middle-of-the-linked-list/" },
          { title: "Remove Duplicates from Sorted List", url: "https://leetcode.com/problems/remove-duplicates-from-sorted-list/" },
        ],
      },
      {
        week: "Week 8: Recursion & Backtracking",
        problems: [
          { title: "Subsets Generation", url: "https://leetcode.com/problems/subsets/" },
          { title: "Permutations", url: "https://leetcode.com/problems/permutations/" },
          { title: "Rat in a Maze", url: "https://www.geeksforgeeks.org/rat-in-a-maze-backtracking-2/" },
          { title: "N-Queens", url: "https://leetcode.com/problems/n-queens/" },
          { title: "Sudoku Solver", url: "https://leetcode.com/problems/sudoku-solver/" },
        ],
      },
    ],
  },
  {
    month: "Month 3 - Advanced Data Structures",
    weeks: [
      {
        week: "Week 9: Trees",
        problems: [
          { title: "Level Order Traversal", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
          { title: "Lowest Common Ancestor", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
          { title: "Validate BST", url: "https://leetcode.com/problems/validate-binary-search-tree/" },
          { title: "Count Leaf Nodes", url: "https://www.geeksforgeeks.org/count-leaf-nodes-in-a-binary-tree/" },
          { title: "Diameter of Binary Tree", url: "https://leetcode.com/problems/diameter-of-binary-tree/" },
        ],
      },
      {
        week: "Week 10: Graphs",
        problems: [
          { title: "Number of Islands", url: "https://leetcode.com/problems/number-of-islands/" },
          { title: "Clone Graph", url: "https://leetcode.com/problems/clone-graph/" },
          { title: "Detect Cycle in Graph", url: "https://www.geeksforgeeks.org/detect-cycle-in-a-graph/" },
          { title: "Dijkstra’s Algorithm", url: "https://www.geeksforgeeks.org/dijkstras-shortest-path-algorithm-greedy-algo-7/" },
          { title: "Minimum Spanning Tree (Kruskal’s)", url: "https://www.geeksforgeeks.org/kruskals-minimum-spanning-tree-algorithm-greedy-algo-2/" },
        ],
      },
      {
        week: "Week 11: Hashing",
        problems: [
          { title: "Two Sum", url: "https://leetcode.com/problems/two-sum/" },
          { title: "Subarray with Given Sum", url: "https://leetcode.com/problems/subarray-sum-equals-k/" },
          { title: "Longest Consecutive Sequence", url: "https://leetcode.com/problems/longest-consecutive-sequence/" },
          { title: "Group Anagrams", url: "https://leetcode.com/problems/group-anagrams/" },
          { title: "Happy Number", url: "https://leetcode.com/problems/happy-number/" },
        ],
      },
      {
        week: "Week 12: Dynamic Programming Basics",
        problems: [
          { title: "Climbing Stairs", url: "https://leetcode.com/problems/climbing-stairs/" },
          { title: "0/1 Knapsack", url: "https://practice.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1" },
          { title: "Coin Change", url: "https://leetcode.com/problems/coin-change/" },
          { title: "Longest Common Subsequence", url: "https://leetcode.com/problems/longest-common-subsequence/" },
          { title: "Fibonacci (DP)", url: "https://leetcode.com/problems/fibonacci-number/" },
        ],
      },
    ],
  },
  {
    month: "Month 4 - Advanced Practice & Interview Prep",
    weeks: [
      {
        week: "Week 13: Advanced DP",
        problems: [
          { title: "Unique Paths", url: "https://leetcode.com/problems/unique-paths/" },
          { title: "Minimum Path Sum", url: "https://leetcode.com/problems/minimum-path-sum/" },
          { title: "Edit Distance", url: "https://leetcode.com/problems/edit-distance/" },
          { title: "Longest Palindromic Subsequence", url: "https://leetcode.com/problems/longest-palindromic-subsequence/" },
          { title: "Wildcard Matching", url: "https://leetcode.com/problems/wildcard-matching/" },
        ],
      },
      {
        week: "Week 14: Greedy Algorithms",
        problems: [
          { title: "Activity Selection", url: "https://practice.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1" },
          { title: "Fractional Knapsack", url: "https://www.geeksforgeeks.org/fractional-knapsack-problem/" },
          { title: "Job Scheduling", url: "https://www.geeksforgeeks.org/job-sequencing-problem/" },
          { title: "Huffman Coding", url: "https://www.geeksforgeeks.org/huffman-coding-greedy-algo-3/" },
          { title: "Minimum Number of Platforms", url: "https://practice.geeksforgeeks.org/problems/minimum-platforms-1587115620/1" },
        ],
      },
      {
        week: "Week 15: Advanced Problems",
        problems: [
          { title: "Trie Implementation", url: "https://leetcode.com/problems/implement-trie-prefix-tree/" },
          { title: "Segment Tree", url: "https://www.geeksforgeeks.org/segment-tree-set-1-range-minimum-query/" },
          { title: "Disjoint Set Union (Union-Find)", url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/" },
          { title: "Binary Indexed Tree (Fenwick Tree)", url: "https://www.geeksforgeeks.org/binary-indexed-tree-or-fenwick-tree-2/" },
          { title: "Sparse Table", url: "https://cp-algorithms.com/data_structures/sparse-table.html" },
        ],
      },
      {
        week: "Week 16: Mock Interviews & Revision",
        problems: [
          { title: "LeetCode Explore", url: "https://leetcode.com/explore/" },
          { title: "Codeforces Contests", url: "https://codeforces.com/contests" },
          { title: "Mock Interview Guide", url: "https://interviewing.io/" },
          { title: "Cracking the Coding Interview Book", url: "https://www.crackingthecodinginterview.com/" },
          { title: "DSA Revision Sheet (Striver)", url: "https://takeuforward.org/interview/strivers-sde-sheet/" },
        ],
      },
    ],
  },
];

function App() {
  const [completed, setCompleted] = useState({});

  const toggleComplete = (monthIndex, weekIndex, problemIndex) => {
    const key = `${monthIndex}-${weekIndex}-${problemIndex}`;
    setCompleted((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div style={{ maxWidth: 900, margin: "auto", padding: 20, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", background: "#f5f7fa", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", marginBottom: 30, color: "#2c3e50" }}>🔥 DSA 4 Month Roadmap & Practice 🔥</h1>
      {roadmap.map((month, mIndex) => (
        <div key={mIndex} style={{ marginBottom: 40 }}>
          <h2 style={{ backgroundColor: "#2980b9", color: "white", padding: "12px 20px", borderRadius: 6 }}>{month.month}</h2>
          {month.weeks.map((week, wIndex) => (
            <div key={wIndex} style={{ marginLeft: 15, marginTop: 20 }}>
              <h3 style={{ color: "#34495e" }}>{week.week}</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 15 }}>
                {week.problems.map((prob, pIndex) => {
                  const key = `${mIndex}-${wIndex}-${pIndex}`;
                  return (
                    <div key={pIndex} style={{ backgroundColor: "white", padding: 15, borderRadius: 8, boxShadow: "0 2px 5px rgba(0,0,0,0.1)", display: "flex", alignItems: "center" }}>
                      <input
                        type="checkbox"
                        checked={!!completed[key]}
                        onChange={() => toggleComplete(mIndex, wIndex, pIndex)}
                        style={{ marginRight: 12, width: 20, height: 20, cursor: "pointer" }}
                        title="Mark as completed"
                      />
                      <a href={prob.url} target="_blank" rel="noopener noreferrer" style={{ color: "#2980b9", fontWeight: "600", textDecoration: "none", flex: 1 }}>
                        {prob.title}
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ))}
      <footer style={{ textAlign: "center", padding: 15, color: "#7f8c8d", borderTop: "1px solid #ddd" }}>
        Created by Arcturus 
      </footer>
    </div>
  );
}

export default App;