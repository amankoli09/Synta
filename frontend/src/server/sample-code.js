// Bundled trusted sample programs for local and hosted deployments.
export default {
  "factorial.py":
    "def factorial(n):\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result\n\nprint(factorial(5))\n",
  "binary_search.cpp":
    "#include <iostream>\n#include <vector>\nint binary_search(const std::vector<int>& values, int target) {\n    int low = 0, high = static_cast<int>(values.size()) - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (values[mid] == target) return mid;\n        if (values[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}\nint main() { std::cout << binary_search({10, 20, 30, 40, 50}, 30) << std::endl; }\n",
  "Palindrome.java":
    'public class Palindrome {\n    public static boolean isPalindrome(String text) {\n        return text.equals(new StringBuilder(text).reverse().toString());\n    }\n    public static void main(String[] args) { System.out.println(isPalindrome("madam")); }\n}\n',
  "sorting.js":
    "const numbers = [5, 2, 8, 1];\nconsole.log(JSON.stringify([...numbers].sort((a, b) => a - b)));\n",
  "students.sql":
    "CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, cgpa REAL NOT NULL);\nINSERT INTO students VALUES (1, 'Asha', 8.5), (2, 'Ravi', 7.2), (3, 'Mira', 8.0);\nSELECT id, name, cgpa FROM students WHERE cgpa >= 8 ORDER BY id;\n",
};
