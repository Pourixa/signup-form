const formLeft = (function () {
  return document.querySelector(".leftform");
})();

const formRight = (function () {
  return document.querySelector(".rightform");
})();

(function () {
  const firstName = formLeft.children[1];
  const email = formLeft.children[3];
  const password = formLeft.children[7];
  const lastName = formRight.children[1];
  const phoneNumber = formRight.children[3];
  const codePostal = formRight.children[5];
  const cPass = formRight.children[7];

  firstName.addEventListener("blur", (e) => validdity(e, "Invalid name"));
  lastName.addEventListener("blur", (e) => validdity(e, "Invalid name"));
  phoneNumber.addEventListener("blur", (e) =>
    validdity(e, "Invalid Phone Number ")
  );
  codePostal.addEventListener("blur", (e) =>
    validdity(e, "Invalid CodePostal ")
  );
  email.addEventListener("blur", (e) => validdity(e, "Invalid Email"));
  cPass.addEventListener("blur", (e) => {
    if (cPass.value != password.value)
      Passvaliddity(e, "Passwords Doesn't math");
  });
})();

function validdity(e, message) {
  {
    if (!e.target.checkValidity()) {
      e.target.setCustomValidity(message);
      e.target.reportValidity();
      e.target.oninput = function (e) {
        e.target.setCustomValidity("");
      };
    }
  }
}

function Passvaliddity(e, message) {
  {
    e.target.setCustomValidity(message);
    e.target.reportValidity();
    e.target.oninput = function (e) {
      e.target.setCustomValidity("");
    };
  }
}
