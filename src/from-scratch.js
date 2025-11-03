// find
const getUserById = (users,id) => {
  return users.find((user)=>id===user.id)

 };

// findIndex
const getIndexOfApple = (arr) => {
  return arr.findIndex((item)=>item.name==='apple')
 };

// reduce
const getSquaredTotal = (nums) => {
  return nums.reduce((squared,current)=>squared+current*current,0)
 };

// every
const hasOnlyEvenNumbers = (nums) => {
  if (nums.length===0){
    return false
  }
  return nums.every((val)=>val%2===0)
};

// some
const anyGreaterThan10 = (nums) => {
  return nums.some((val)=>val>10)
 };

// Use your judgement to decide which array method to use!
const roundAll = (nums) => {
  return nums.map((value)=>Math.round(value))
 };

const onlyStrings = (arr) => {
  return arr.filter((value)=>String(value)===value)
 };

const stringsToLength = (arr) => {
  return arr.map((value)=>value.length)
 };

const totalGreaterThanGiven = (arr,test) => {
  return arr.reduce((sum,current)=>sum+current,0)>test
 };

const numberOfLongWords = (arr) => {
  return arr.reduce((count,current)=>{
    if(current.length>4)return count+1;
    return count;},0)
 };

const numberOfCharacters = (string) => {
  return string.split('').reduce((freq,current)=>{
    freq[current]=freq[current]?freq[current]+1:1
    return freq
  },{})
 };

const removeJerkFromCompany = (company) => {
  company.splice(company.findIndex((person)=>person.personality=='jerk'),1)
 };

const chosenCoordinates = (coords,value1) => {
  let reduced = coords.map((value)=>value[0]+value[1]) 
 return coords[reduced.findIndex((value)=>value==value1)]
 };

// Sorting Functions
const sortWords = (words) => {
  return [...words].sort()
 };

const sortNumbers = (nums) => {
  return nums.sort((a,b)=>{return a-b})
 };

const sortNumbersBetter = (nums,isAscending) => {
  if(!isAscending){
    return nums.sort((a,b)=>a-b)
  }
  return nums.sort((a,b)=>b-a)
 };

const sortUsersByOrder = (users) => {
  return [...users].sort((a,b)=>a.order-b.order)
 };

const sortUsersByName = (users) => {
let sorted=[...users].map((value)=>value.name).sort()
return sorted.map((value)=>
  users[users.findIndex((user)=>user.name==value)])
 };

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
