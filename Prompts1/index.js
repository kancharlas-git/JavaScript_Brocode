let userName;
userName = document.getElementById("submit").onclick = function () {
  userName = document.getElementById("username").value;
  console.log(userName);
  document.getElementById("heading").textContent = `Hello ${userName}`;
};
