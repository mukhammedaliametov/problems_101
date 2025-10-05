// 1.
// const filterRepeatNum = (a, b) => {
//     let sum = [];
//     let arr = [...a, ...b];
//     for(let i = 0; i < arr.length; i++){
//         for(let j = i + 1; j < arr.length; j++){
//             if(arr[i] == arr[j]){
//                 sum.push(arr[i]);
//             }
//         }
//     }
//     return sum;
// }

// console.log(filterRepeatNum([1, 2, 3, 4], [3, 4, 5, 6]));

// 4.
// const moveNum = (arr, k) => {
//   let newArr = [];
//   let move = [];
//   for (let i = 0; i <= k; i++) {
//     newArr.push(arr[i]);
//   }
//   for (let j = k + 1; j < arr.length; j++) {
//     move.push(arr[j]);
//   }
//   console.log([...move, ...newArr]);
// };

// moveNum([1, 2, 3, 4, 5], 2);

// 5.
// const NxM = (arr1, arr2) => {
//     for(let i = 0; i < arr1.length; i++){
//         console.log([arr1[i], arr2[i]]);
//     }
// };

// NxM([1, 2, 3], [4, 5, 6]);

// 8.
// const evenodd = (arr) => {
//     let even = [];
//     let odd = [];
//     for(let i = 0; i < arr.length; i++){
//         if(arr[i] % 2 == 0){
//             even.push(arr[i]);
//         }else{
//             odd.push(arr[i]);
//         }
//     }
//     return {even, odd};
// }
// console.log(evenodd([1,2,3,4,5,6]));

// Texnik intervyu: https://chatgpt.com/share/68e25caf-5a70-800c-ae74-68ccd0b923b2
