const loginSwitch = document.querySelector(".login-switch");
      const signupSwitch = document.querySelector(".signup-switch");
      const loginContainer = document.querySelector(".login-container");
      const haveAccount = document.querySelector(".if-account");
      const ifDontAccount = document.querySelector(".if-dont-account");
      const highlight = document.querySelector(".highlight");
      const signupBtn = document.querySelector(".sign-up");
      const signUpPartForm = document.querySelector(".signup-part-form");

      loginSwitch.addEventListener("click", () => {
        loginContainer.classList.toggle("reverse");
        loginSwitch.style.display = "none";
        haveAccount.style.display = "none";
        ifDontAccount.style.display = "flex";
        signupSwitch.style.display = "flex";
        highlight.innerText = "Login Your Account";
        signupBtn.innerText = "Login";
        signUpPartForm.style.setProperty("display", "none", "important");
      });
      signupSwitch.addEventListener("click", () => {
        loginContainer.classList.toggle("reverse");
        loginSwitch.style.display = "flex";
        haveAccount.style.display = "block";
        ifDontAccount.style.display = "none";
        signupSwitch.style.display = "none";
        highlight.innerText = "Create Your Account";
        signupBtn.innerText = "Sign Up";
        signUpPartForm.style.setProperty("display", "flex", "important");
      });