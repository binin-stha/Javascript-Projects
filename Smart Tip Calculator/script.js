const form = document.querySelector("form");
const result = document.querySelector("#result");
const tip = document.querySelector("#tip");
const totalBill = document.querySelector("#totalBill");
const billPerPerson = document.querySelector("#billPerPerson");
const error = document.querySelector("#error");
const reset = document.querySelector("#reset");
// console.log(form);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const billAmount = Number(document.querySelector("#billAmount").value);
  const tipPercent = Number(document.querySelector("#tipPercent").value);
  const numberOfPeople = Number(
    document.querySelector("#numberOfPeople").value,
  );
  validateInput(billAmount, tipPercent, numberOfPeople);
  // check if every value is valid
});

const validateInput = (billAmount, tipPercent, numberOfPeople) => {
  if (!billAmount) {
    let resultMsg = "Bill Amount cannot be zero or empty";
    error.innerHTML = `<p>${resultMsg}</p>`;

    // result.style.display = "none";
    result.style.display = "none";
    error.style.display = "block";
  } else {
    error.style.display = "none";
    calculateTip(billAmount, tipPercent, numberOfPeople);
  }
};

const calculateTip = (bill, tip, people) => {
  const totalTip = ((tip / 100) * bill).toFixed(2);
  const totalBill = (bill + Number(totalTip)).toFixed(2);
  const billPerPerson = (totalBill / people).toFixed(2);

  displayResult(totalTip, totalBill, billPerPerson);
};

const displayResult = (tipAmount, totalBillAmount, perPersonBill) => {
  tip.textContent = tipAmount;
  totalBill.textContent = totalBillAmount;
  billPerPerson.textContent = perPersonBill;

  result.style.display = "block";
  // error.style.display = "none";
};

// ------ RESET BTN LOGIC -----
reset.addEventListener("click", (e) => {
  result.style.display = "none";
  error.style.display = "none";
  totalBill.value = "";
});
