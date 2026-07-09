const loginbtn = document.querySelector(".loginbutton");
const signupbtn = document.querySelector(".signupbtn");
const signupform = document.querySelector(".Signup-form");
const loginform = document.querySelector(".login-form");

if (signupform) {
  signupform.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.querySelector("#username").value.trim();
    const password = document.querySelector("#password").value.trim();

    if (username === "" || password === "") {
      alert("Please fill all the Field");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // exist the users
    const userexist = users.find(function (element) {
      return element.username === username;
    });
    if (userexist) {
      alert("User already there");
      console.log("problem");
      return;
    }

    //  create new users
    const newUser = {
      username,
      password,
    };
    // user ban jayega toh push kardege usko localstorage mai
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signed up successfully");

    window.location.href = "index.html";
  });
}

if (loginform) {
  loginform.addEventListener("submit", function (event) {
    event.preventDefault();
    const username = document.querySelector("#username").value.trim();
    const password = document.querySelector("#password").value.trim();
    //   stored users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const validuser = users.find(function (element) {
      return element.username === username && element.password === password;
    });
    //   check user i there or not
    if (!validuser) {
      alert("User is not registered....");
      return;
    }
    //  check user password is match or not
    if (validuser.password !== password) {
      alert("wrong Detail...");
      return;
    }

    if (validuser) {
      alert("Login Successfully");
      localStorage.setItem("loggeduser", JSON.stringify(validuser));
      window.location.href = "./main.html";
    } else {
      alert("Invalid username and Password");
    }
  });
}

const currentUser = JSON.parse(localStorage.getItem("loggeduser"));
const isMainPage = window.location.pathname.includes("main.html");

if (!currentUser && isMainPage) {
  window.location.href = "index.html";
}

// ========================================================
// main.html
// ========================================================
const logout = document.querySelector(".logout");
const mainform = document.querySelector("#expenseForm");
const resetBtn = document.querySelector("#resetBtn");
const amt = document.querySelector("#amount");
const describe = document.querySelector("#description");
const typeInput = document.querySelector("#type");
const history = document.querySelector(".history");
const totalexpense = document.querySelector("#totalExpense");
const totalincome = document.querySelector("#totalIncome");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function displaytransaction() {
  if (!history) return;

  history.innerHTML = "";
  if (transactions.length === 0) {
    history.innerHTML = `<p class="empty">No transactions yet.</p>`;
    if (totalincome) totalincome.textContent = "₹0";
    if (totalexpense) totalexpense.textContent = "- ₹0";
    return;
  }

  let income = 0;
  let expense = 0;

  transactions.forEach((element) => {
    const div = document.createElement("div");
    div.classList.add("transaction");
    div.classList.add(element.type);

    div.innerHTML = `
      <span>${element.describe}</span>
      <span>${element.type === "income" ? "+" : "-"} ₹${element.amt}</span>
    `;

    history.appendChild(div);

    if (element.type === "income") {
      income += Number(element.amt);
    } else {
      expense += Number(element.amt);
    }
  });

  if (totalincome) totalincome.textContent = "₹" + income;
  if (totalexpense) totalexpense.textContent = "- ₹" + expense;
}

if (mainform) {
  mainform.addEventListener("submit", function (element) {
    element.preventDefault();

    const newTransaction = {
      amt: Number(amt.value),
      describe: describe.value.trim(),
      type: typeInput.value,
    };

    transactions.push(newTransaction);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    displaytransaction();
    mainform.reset();
  });
}

if (resetBtn) {
  resetBtn.addEventListener("click", function () {
    transactions = [];
    localStorage.removeItem("transactions");
    displaytransaction();
    if (mainform) mainform.reset();
  });
}

if (logout) {
  logout.addEventListener("click", function () {
    localStorage.removeItem("loggeduser");
    window.location.href = "./index.html";
  });
}

displaytransaction();


// =================================
// dark theme
// =================================
const light=document.querySelector(".ri-contrast-2-line")
const dark=document.querySelector(".ri-contrast-2-fill")
const main=document.querySelector(".theme")

light.addEventListener("click",function(){
  dark.style.display="block"
  light.style.display="none"
  main.style.backgroundColor="#1E1F26"
  main.style.color="white"
})

dark.addEventListener("click",function(){
   dark.style.display="none"
  light.style.display="block"
  main.style.backgroundColor="white"
  main.style.color="black"
})