let nameInput = document.getElementById("nameInput");
let nameSubmitBtn = document.querySelector(".nameSubmitBtn");
let tableHead = document.querySelector(".tableHead");
let tableBody = document.querySelector(".tableBody");
let asendingBtn = document.getElementById('asendingBtn')
let desendingBtn = document.getElementById('desendingBtn')

let tableHeadRow = `<tr><th>Names</th></tr>`;
tableHead.innerHTML = tableHeadRow;

let userName = [];

nameSubmitBtn.addEventListener("click", (event) => {
  event.preventDefault();
  
  let name = nameInput.value;
  userName.push(name);
  let tableBodyRow = '';

  userName.forEach((name)=>{
    tableBodyRow += `<tr><td>${name}</td></tr>`
  })
  
  tableBody.innerHTML = tableBodyRow
});

asendingBtn.addEventListener('click',()=>{
let asendingOrder = userName.toSorted((a,b)=> a.localeCompare(b))
let tableBodyRow = '';
asendingOrder.forEach((sortedName)=>{
tableBodyRow += `<tr><td>${sortedName}</td></tr>`
});
 tableBody.innerHTML = tableBodyRow
});

desendingBtn.addEventListener('click',()=>{
let desendingOrder = userName.toSorted((a,b)=> b.localeCompare(a))
let tableBodyRow = '';
desendingOrder.forEach((sortedName)=>{
tableBodyRow += `<tr><td>${sortedName}</td></tr>`
});
 tableBody.innerHTML = tableBodyRow
});

