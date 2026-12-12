// Check the form before sending
function validateForm() {
  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;
  var address = document.getElementById("address").value;
  var city = document.getElementById("city").value;
  var pincode = document.getElementById("pincode").value;
  var date = document.getElementById("date").value;
  var items = document.getElementById("items").value;
  var food = document.getElementById("food").checked;
  var clothes = document.getElementById("clothes").checked;

  if (name == "") {
    alert("Please enter your name");
    return false;
  }
  if (phone.length != 10 || isNaN(phone)) {
    alert("Please enter a valid 10 digit mobile number");
    return false;
  }
  if (address == "" || city == "") {
    alert("Please enter your full address and city");
    return false;
  }
  if (pincode.length != 6 || isNaN(pincode)) {
    alert("Pincode should be 6 digits");
    return false;
  }
  if (date == "") {
    alert("Please choose a pickup date");
    return false;
  }
  if (food == false && clothes == false) {
    alert("Please select food or clothes");
    return false;
  }
  if (items == "") {
    alert("Please write the items you are donating");
    return false;
  }
  return true;
}

// Send the form to Web3Forms when Submit is clicked
var form = document.getElementById("donateForm");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from going to another site

  if (validateForm() == false) {
    return;
  }

  var data = Object.fromEntries(new FormData(form));

  fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify(data)
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (result) {
      if (result.success) {
        alert("Thank you " + data.name + "! Our team will call you soon.");
        form.reset();
      } else {
        alert("Something went wrong: " + result.message);
      }
    })
    .catch(function () {
      alert("Could not send the form. Please check your internet and try again.");
    });
});

// Don't allow past dates for pickup
var today = new Date().toISOString().split("T")[0];
document.getElementById("date").setAttribute("min", today);
