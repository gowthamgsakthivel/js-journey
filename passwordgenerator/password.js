function generatePassword(length ,includeLowerCase, includeUpperCase, includeSpecialChars, includeNumbers) {
    const lowercasechar = 'abcdefghijklmnopqrstuvwxyz';
    const uppercasechar = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const specialchar = '!@#$%^&*()_+[]{}|;:,.<>?';
    const numberchar = '0123456789';

    let allowedChar = '';
    let password = '';

    allowedChar += includeLowerCase ? lowercasechar : '';
    allowedChar += includeUpperCase ? uppercasechar : '';
    allowedChar += includeSpecialChars ? specialchar : '';
    allowedChar += includeNumbers ? numberchar : '';
    

    if (length <= 0){
        return `(password must contain 12 characters)`;
    }
    if (allowedChar.length === 0){
        return `(password must contain all character)`;
    }
    for(let i=0; i< length; i++){
        let randomIndex = Math.floor(Math.random()*allowedChar.length);
        password += allowedChar[randomIndex];
    }
    return password;

}



const passwordLength = 15;
const includeLowerCase = true;
const includeUpperCase = true;
const includeSpecialChars = true;
const includeNumbers = true;

const password = generatePassword(passwordLength, includeLowerCase, includeUpperCase, includeSpecialChars, includeNumbers);

console.log(`Generate password: ${password}`);