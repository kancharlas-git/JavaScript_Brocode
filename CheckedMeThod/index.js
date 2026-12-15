const checkSubScribe = document.getElementById("checkSubScribe");

const visabtn = document.getElementById("visabtn");
const mastercardbtn = document.getElementById("mastercardbtn");
const paypalbtn = document.getElementById("paypalbtn");

const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

const submit = document.getElementById("submit");

submit.onclick = function () {
  if (checkSubScribe.checked) {
    subResult.textContent = "You are subscribed";
  } else {
    subResult.textContent = "You are NOT subscribed";
  }

  if (visabtn.checked) {
    paymentResult.textContent = "You are paying through Visa";
  } else if (mastercardbtn.checked) {
    paymentResult.textContent = "You are paying through Master card";
  } else if (paypalbtn.checked) {
    paymentResult.textContent = "You are paying through Paypal";
  } else {
    paymentResult.textContent = "You must select a payment mode";
  }
};
