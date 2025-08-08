const ps = {
    lovercase: "abcdefghijklmnopqrstuvwxyz",
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    numbers: "123456789",
    symbols: "~!@#$%^&*()-_=+[]{}|;:,<.>?"
}

const passwordLength = document.querySelector('.pass-length input');
const passwordDetails = document.querySelector('.pass-length .details span');
const passwordIndicator = document.querySelector('.pass-indicator');
const passwordInput = document.querySelector('.input-box input');
const generateBtn = document.querySelector('.generate-btn');
const copyButton = document.querySelector('.material-symbols-rounded');

const randomInteger = (min, max) => Math.floor(min + Math.random() * (max + 1 - min));

const shuffleString = str => str.split('').sort(function () { return 0.5 - Math.random() }).join('');

const updatePasswordIndicator = l => {
    passwordDetails.textContent = l;
    passwordIndicator.classList.remove('strong', 'medium');
    if (l >= 16) {
        passwordIndicator.classList.add('strong');
        passwordIndicator.classList.remove('weak');
    }
    else if (l >= 8) {
        passwordIndicator.classList.add('medium');
        passwordIndicator.classList.remove('weak');
    }
    else passwordIndicator.classList.add('weak');
}

const copyPassword = () => {
    navigator.clipboard.writeText(passwordInput.value);
    copyButton.textContent = 'check';
    copyButton.style.color = 'red';
    setTimeout(function () {
        copyButton.textContent = 'copy_all';
        copyButton.style.color = '#707070';
    }, 1000)
}

const restorePasswordOptions = () => {
    if (localStorage.getItem('passwordOptions')) {
        const passwordOptions = JSON.parse(localStorage.getItem('passwordOptions'));
        uppercase.checked = passwordOptions['uppercase'];
        numbers.checked = passwordOptions['numbers'];
        symbols.checked = passwordOptions['symbols'];
        passwordLength.value = passwordOptions.length;
    }
}

const savePasswordOptions = () => {
    const passwordOptions = {};
    passwordOptions['length'] = +passwordLength.value;
    passwordOptions['uppercase'] = uppercase.checked;
    passwordOptions['numbers'] = numbers.checked;
    passwordOptions['symbols'] = symbols.checked;
    localStorage.setItem('passwordOptions', JSON.stringify(passwordOptions));
}

const generatePassword = () => {
    savePasswordOptions();
    const length = +passwordLength.value;
    console.log(length);
    updatePasswordIndicator(length);
    let passString = shuffleString(ps.lovercase);

    if (uppercase.checked) passString = shuffleString(passString + ps.uppercase);
    if (numbers.checked) passString = shuffleString(passString + ps.numbers);
    if (symbols.checked) passString = shuffleString(passString + ps.symbols);

    let randomPassword = '';

    for (let i = 0; i < length; i++) {
        passString = shuffleString(passString);
        let random = randomInteger(0, passString.length - 1);
        randomPassword += passString[random];
    }

    passwordInput.value = randomPassword;
}

restorePasswordOptions();
passwordLength.oninput = generatePassword;
generateBtn.onclick = generatePassword;
generatePassword();
copyButton.onclick = copyPassword;
