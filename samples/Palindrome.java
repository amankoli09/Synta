public class Palindrome {
    public static boolean isPalindrome(String text) {
        return text.equals(new StringBuilder(text).reverse().toString());
    }
    public static void main(String[] args) { System.out.println(isPalindrome("madam")); }
}
