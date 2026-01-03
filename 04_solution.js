// the password validation

   function validatePassword(password) {
  if (password.length < 8) {
    return "Password too short";
  }

  if (!/[0-9]/.test(password)) {
    return "Number missing";
  }

  if (!/[A-Z]/.test(password)) {
    return "Capital letter missing";
  }

  return "Password is valid";
}

console.log(validatePassword("Hello123"));
   