  document.addEventListener("DOMContentLoaded", function() {
  const registerBtn = document.getElementById("registerBtn");
  const formbox = document.getElementById("formbox");
  const close=document.getElementById("close");
  //const signUpForm = document.getElementById("signUpForm");

  registerBtn.addEventListener("click", function() {
    // Show login form
    formbox.classList.add("active");
   // signUpForm.classList.remove("active");
  });

  close.addEventListener("click", function() {
    // Show login form
    formbox.classList.remove("active");
   // signUpForm.classList.remove("active");
  });
  // Additional logic for other menu items if needed
});

/* Sign Up and Sign In Start*/
let signupBtn=document.getElementById("signupBtn");
let signinBtn=document.getElementById("signinBtn");
let nameField=document.getElementById("nameField");
let title=document.getElementById("title");

signinBtn.onclick=function(){
    nameField.style.maxHeight="0";
    title.innerHTML="Sign In";
    signupBtn.classList.add("disable");
    signinBtn.classList.remove("disable");
}

signupBtn.onclick=function(){
    nameField.style.maxHeight="60px";
    title.innerHTML="Sign Up";
    signupBtn.classList.remove("disable");
    signinBtn.classList.add("disable");
}
/* Sign Up and Sign In End*/


/* Sign In button  */
document.addEventListener("DOMContentLoaded", function() {
  const loginBtn = document.getElementById("loginBtn");
  const formboxs = document.getElementById("formboxs");
  const closes=document.getElementById("closes");
  //const signUpForm = document.getElementById("signUpForm");

  loginBtn.addEventListener("click", function() {
    // Show login form
    formboxs.classList.add("active");
   // signUpForm.classList.remove("active");
  });

  closes.addEventListener("click", function() {
    // Show login form
    formboxs.classList.remove("active");
   // signUpForm.classList.remove("active");
  });
  // Additional logic for other menu items if needed
});
/* Sign In button Closed*/

/* Home Form Start */

document.addEventListener("DOMContentLoaded", function() {
  const homeBtn = document.getElementById("homeBtn");
  const formboxss = document.getElementById("formboxss");
  const exit=document.getElementById("exit");
  //const signUpForm = document.getElementById("signUpForm");

  homeBtn.addEventListener("click", function() {
    // Show login form
    formboxss.classList.add("active");
   // signUpForm.classList.remove("active");
  });

  exit.addEventListener("click", function() {
    // Show login form
    formboxss.classList.remove("active");
   // signUpForm.classList.remove("active");
  });
  // Additional logic for other menu items if needed
});
/* Home Form End */


/* When we cick in Register button then login form will remove active  */
document.addEventListener("DOMContentLoaded", function() {
  const loginBtn = document.getElementById("loginBtn");
  const formbox = document.getElementById("formbox");
  const formboxss = document.getElementById("formboxss");

  //const signUpForm = document.getElementById("signUpForm");

  loginBtn.addEventListener("click", function() {
    // Show login form
    formbox.classList.remove("active");
    formboxss.classList.remove("active");

   // signUpForm.classList.remove("active");
  });
});
/* Sign In button Closed*/

/* When we cick in Register button then login form will remove active  */
document.addEventListener("DOMContentLoaded", function() {
  const registerBtn = document.getElementById("registerBtn");
  const formboxs = document.getElementById("formboxs");
  const formboxss = document.getElementById("formboxss");
  const footercontainer=document.getElementById("footercontainer");

  //const signUpForm = document.getElementById("signUpForm");

  registerBtn.addEventListener("click", function() {
    // Show login form
    formboxs.classList.remove("active");
    formboxss.classList.remove("active");
    footercontainer.classList.remove("active");
    
   // signUpForm.classList.remove("active");
  });
});
/* Sign In button Closed*/

/* When we cick in Register button then login form will remove active  */
document.addEventListener("DOMContentLoaded", function() {
  const homeBtn = document.getElementById("homeBtn");
  const formbox = document.getElementById("formbox");
  const formboxs = document.getElementById("formboxs");

  //const signUpForm = document.getElementById("signUpForm");

  homeBtn.addEventListener("click", function() {
    // Show login form
    formbox.classList.remove("active");
    formboxs.classList.remove("active");
   // signUpForm.classList.remove("active");
  });
});
/* Sign In button Closed*/
