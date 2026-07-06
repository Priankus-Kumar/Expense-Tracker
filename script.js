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
      console.log("problem")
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
