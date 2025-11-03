const filterVipUsers = (users, vipUserIdsSet) => {
  return [...users].filter((user) => vipUserIdsSet.has(user.id));
};

const multiplicativeAverage = (nums) => {
  

  return nums.reduce((product,current)=>{return product*current},1) / nums.length;
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
