 function checkPalindrome(str) {
     if (str.split('').reverse().join('') === str) {
         console.log('it is a palindrome');
     } else {
         console.log('error');
     }
 }
 checkPalindrome('naman');
