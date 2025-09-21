
                   //parameter: password
const passwordValidator=(password)=>{
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasDigit = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    if (password.length < minLength) {
        return "Password must be at least 8 characters long." 
    }  
    if (!hasDigit) {
        return "Password must contain at least one digit."
    }
    if (!hasUpperCase) {
        return "Password must contain at least one uppercase letter." 
    }
    if (!hasLowerCase) {
        return "Password must contain at least one lowercase letter." 
    }
  
    if (!hasSpecialChar) {
        return "Password must contain at least one special character." 
    }
    return "Password is valid."
}






    
//use process.argv to get the password from command line arguments
const args = process.argv.slice(2);
console.log(args);
if (args.length === 0) {
    console.log("Please provide a password to validate.");
    process.exit(1);
}
const password = args
[0];
console.log(passwordValidator(password));

// Example usage
// console.log(passwordValidator("Password1!")); // Valid password
// console


