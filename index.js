/**
 * Write a function named containsDuplicate that takes an array of integers (nums) as input 
 * and returns true if any value appears at least twice in the array, and false if every element is distinct.
 *
 * Problem: Given an integer array nums, return true if any value appears at least twice in the array, 
 * and return false if every element is distinct.
 *
 * Examples:
 * - containsDuplicate([1,2,3,1]) → true
 * - containsDuplicate([1,2,3,4]) → false  
 * - containsDuplicate([1,1,1,3,3,4,3,2,4,2]) → true
 */

const containsDuplicate = (nums) => {
  //write your code here
  const obj = {} /* empty object that will contain all the iterated ints in the array */
  for (let i = 0; i < nums.length; i++){ /* loop through array and put every int into the empty object above */
    if(obj[nums[i]]){       /*  contition for if the int is already in the object and if its not put it in there if it is add an increment*/ 
      obj[nums[i]]++
    }else {
      obj[nums[i]] = 1
    }
   
  } 
  // return obj
   
  for(let i = 0;i < nums.length; i++){ /* looping again to find out if the ints are repeating which would be tru if it shows up more than once and false if its only once that it shows up */
    if(obj[nums[i]] > 1){ 
      return true
    } else {
      return false
    }
   if (nums.length === 0){ /* was trying to checking edgecase for if the array is empty */
    return false
   }
  }
  
  return obj

};
/*if the condition is "(obj[nums[i]])=== true" on line 17, dif result find out why */
// didnt get  finish. I was trying to make sure the function handle the endgecases but didnt have enough time to do so

const arr = [1, 1, 2, 3, 4, 5, 6, 4] 
console.log(containsDuplicate(arr))


// Export the function for testing
module.exports = { containsDuplicate };

// Example usage (commented out to avoid interference with tests)
// console.log(containsDuplicate([1,2,3,1])); // → true
// console.log(containsDuplicate([1,2,3,4])); // → false
// console.log(containsDuplicate([1,1,1,3,3,4,3,2,4,2])); // → true