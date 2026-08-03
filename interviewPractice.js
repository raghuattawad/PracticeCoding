let x  = "Learn"
console.log(x.substring(5,1))

const s1 = "hello"
const s2 = new String("hello")
console.log(s1 == s2)
console.log(s1 === s2)


  let a = 'jscafe'
  a[0] = 'c'

  console.log(a)

  // find common elements in Array






  /// find Contains Duplicate problem(#217)

 function containsDuplicate(nums) {

    let seen = {};

    for (let num of nums) {

        if (seen[num]) {
            return true;
        }
        seen[num] = true;

    }

    return false;
}

  console.log("Check dup",containsDuplicate([1,2,3]));

  // one more modern approah using Set

  function containDuplicatesUsingSet(nums){


    const uniqueSet = new Set(nums)

    return uniqueSet.size !== nums.length;

  }

  console.log("USING Set:",containDuplicatesUsingSet([1,2,3,5]));

