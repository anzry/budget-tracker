const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

function updateLocalStorage() {
localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);
}

function addTransaction() {

const text =
document.getElementById("text").value;

const amount =
+document.getElementById("amount").value;

if(text.trim()==="" || amount===""){
alert("Please enter valid details");
return;
}

const transaction = {
id: Date.now(),
text,
amount
};

transactions.push(transaction);

updateLocalStorage();

document.getElementById("text").value="";
document.getElementById("amount").value="";

renderTransactions();
}

function removeTransaction(id){

transactions =
transactions.filter(
item => item.id !== id
);

updateLocalStorage();

renderTransactions();
}

function renderTransactions(){

list.innerHTML="";

transactions.forEach(item=>{

const li =
document.createElement("li");

li.classList.add(
"transaction",
item.amount > 0 ? "plus" : "minus"
);

li.innerHTML=`
<span>
${item.text}
</span>

<span>
₹${item.amount}
</span>

<button
class="delete-btn"
onclick="removeTransaction(${item.id})">
✕
</button>
`;

list.appendChild(li);
});

updateValues();
}

function updateValues(){

const amounts =
transactions.map(item=>item.amount);

const total =
amounts.reduce(
(acc,item)=>acc+item,
0
).toFixed(2);

const incomeTotal =
amounts
.filter(item=>item>0)
.reduce(
(acc,item)=>acc+item,
0
).toFixed(2);

const expenseTotal =
(
amounts
.filter(item=>item<0)
.reduce(
(acc,item)=>acc+item,
0
)*-1
).toFixed(2);

balance.innerText = `₹${total}`;
income.innerText = `₹${incomeTotal}`;
expense.innerText = `₹${expenseTotal}`;
}

renderTransactions();