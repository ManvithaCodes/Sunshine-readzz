const users = {
  admin: "admin123",
  user1: "password1",
  user2: "password2",
};

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  if (users.hasOwnProperty(username) && users[username] === password) {
    //console.log("redirecting to indexpage.html");
    window.location.assign("/home/u2/mgoginen/public_html/indexpage.html"
    );  console.log("redirected to indexpage.html");
window.location.href = "https://mason.gmu.edu/~mgoginen/indexpage.html"; // absolute URL with domain name
  } else {
    const response = document.getElementById("IncorrectPassword");
    response.innerHTML = "<br><br>Invalid Username/Password";
  }
}

function registerNewUser() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  if (users.hasOwnProperty(username)) {
    alert("Username already exists. Please choose another one");
    console.log(users);
    return;
    
  }
  users[username] = password;
  console.log(users);
  alert("User added successfully. Please login using the created credentials");
  window.location.assign(
    "file:///Users/himasrigorijala/Desktop/HIMA%20HTML/login/login/indexpage/login.html"
  );
}