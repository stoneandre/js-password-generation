//#region ДОСТУП
const passwordInput = document.getElementById('password')
const copyBtn = document.querySelector('.copy')
const inputs = [...document.querySelectorAll('input:not([type="text"])')]
// console.log(inputs);
const lengthInput = document.getElementById('length')
const lengthText = document.getElementById('lengthText')
// console.log(lenghtInput);
// console.log(lenghtText);
//#endregion

//#region ДАННІ
const symbols = ['@', '#', '$', '%',]
const numbers = [2, 3, 4, 5, 6, 7, 8, 9]
const similarNumbers = [0, 1]
const similarLowercase = ['i', 'l', 'o']
const similarUppercase = ['I', 'L', 'O']

// console.log(Array(26));
// console.log(Array.from(Array(26)));
// console.log(Array.from(Array(26)).map((item,index)=> index+97));

const characterCodes = Array.from(Array(26)).map((item, index) => index + 97)
// console.log(characterCodes);
// debugger
const lowerCaseLeters = characterCodes
    .map((code) => String.fromCharCode(code))
    .filter((letter) => !similarLowercase.includes(letter))
// console.log(lowerCaseLeters);

const upperCaseLeters = lowerCaseLeters.map((letter) => letter.toUpperCase())
// console.log(upperCaseLeters);
//#endregion

//#region UPDATE
const updatePassword = () => {
    // Виклик функції генерування пароля
    // console.log('Пароль оновлено');
    const lengthFromRange = lengthInput.value


    // console.log(inputs[1]);

    const checkedBoxValues = inputs
        .slice(1)
        .map((input) => input.checked)

    // console.log(checkedBoxValues);
    const password = generatePassword(lengthFromRange, ...checkedBoxValues)
    lengthText.textContent = lengthFromRange
    passwordInput.value = password
}
//#endregion

//#region  GENERATE
const generatePassword = (lengthPass, hasSymbols, hasNumbers, hasLowerCase, hasUpperCase, hasSimilar) => {
    // Логіка генерації паролю
    // console.log(lengthPass,hasSymbals,hasNumbers,hasLowerCase,hasUpperCase,hasSimilar);
    let aviliableCharacters = [
        ...(hasSymbols ? symbols : []),
        ...(hasNumbers ? numbers : []),
        ...(hasLowerCase ? lowerCaseLeters : []),
        ...(hasUpperCase ? upperCaseLeters : []),
    ]
    // console.log(aviliableCharacters);
    if (hasSimilar) {
        if (hasNumbers) {
            aviliableCharacters = [...aviliableCharacters, ...similarNumbers]
            // console.log(aviliableCharacters);

        }
        if (hasLowerCase) {
            aviliableCharacters = [...aviliableCharacters, ...similarLowercase]
            // console.log(aviliableCharacters);

        }
        if (hasUpperCase) {
            aviliableCharacters = [...aviliableCharacters, ...similarUppercase]
            // console.log(aviliableCharacters);

        }
    }
    let password = ''
    if (aviliableCharacters.length === 0) {
        return password
    }
    for (let i = 0; i < lengthPass; i++) {
        const randomIndex = Math.floor(Math.random() * aviliableCharacters.length)
        // console.log(randomIndex);
        password = password + aviliableCharacters[randomIndex]
        // console.log(password);

    }
    console.log(password);
    
    return password
}
//#endregion

//#region EVENT
inputs.forEach((input) => {
    input.addEventListener('input', updatePassword)
})
//#endregion

//#region COPY
copyBtn.addEventListener('click',()=>{
 const data = passwordInput.value
    navigator.clipboard.writeText(data)
    copyBtn.disabled = true
    copyBtn.style.opacity = '0.5'
    // copyBtn.style.tranthition = 'opacity 3s ease-in-out'
    setTimeout(()=>{
        copyBtn.disabled = false
        copyBtn.style.opacity = '1'
        passwordInput.value = ''
        navigator.clipboard.writeText('')
    },10*1000)
})





//#endregion
updatePassword()