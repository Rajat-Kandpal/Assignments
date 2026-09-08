const form = document.getElementById('emp-registration-form');

const regexRules = {
  empId: /^EMP-\d{4,6}$/,
  fullName: /^[A-Z][a-zA-Z\s]{2,}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  mobile: /^\d{10}$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
};

function triggerError(fieldId, show) {
  const errEl = document.getElementById(`err-${fieldId}`);
  if (errEl) errEl.classList.toggle('hidden', !show);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let isValid = true;

  const empIdVal = document.getElementById('empId').value.trim();
  const isEmpIdValid = regexRules.empId.test(empIdVal);
  triggerError('empId', !isEmpIdValid);
  if (!isEmpIdValid) isValid = false;

  const nameVal = document.getElementById('fullName').value.trim();
  const isNameValid = regexRules.fullName.test(nameVal);
  triggerError('fullName', !isNameValid);
  if (!isNameValid) isValid = false;

  const emailVal = document.getElementById('email').value.trim();
  const isEmailValid = regexRules.email.test(emailVal);
  triggerError('email', !isEmailValid);
  if (!isEmailValid) isValid = false;

  const mobileVal = document.getElementById('mobile').value.trim();
  const isMobileValid = regexRules.mobile.test(mobileVal);
  triggerError('mobile', !isMobileValid);
  if (!isMobileValid) isValid = false;

  const deptVal = document.getElementById('department').value;
  triggerError('department', !deptVal);
  if (!deptVal) isValid = false;

  const desigVal = document.getElementById('designation').value.trim();
  triggerError('designation', !desigVal);
  if (!desigVal) isValid = false;

  const dojVal = document.getElementById('doj').value;
  triggerError('doj', !dojVal);
  if (!dojVal) isValid = false;

  const salaryVal = parseFloat(document.getElementById('salary').value);
  const isSalaryValid = !isNaN(salaryVal) && salaryVal > 0;
  triggerError('salary', !isSalaryValid);
  if (!isSalaryValid) isValid = false;

  const passVal = document.getElementById('password').value;
  const isPassValid = regexRules.password.test(passVal);
  triggerError('password', !isPassValid);
  if (!isPassValid) isValid = false;

  const confirmPassVal = document.getElementById('confirmPassword').value;
  const isConfirmValid = passVal && (passVal === confirmPassVal);
  triggerError('confirmPassword', !isConfirmValid);
  if (!isConfirmValid) isValid = false;

  const photoFile = document.getElementById('profilePhoto').files[0];
  const validPhoto = photoFile && ['image/jpeg', 'image/png'].includes(photoFile.type) && photoFile.size <= 2 * 1024 * 1024;
  triggerError('photo', !validPhoto);
  if (!validPhoto) isValid = false;

  const resumeFile = document.getElementById('resume').files[0];
  const validResume = resumeFile && resumeFile.type === 'application/pdf';
  triggerError('resume', !validResume);
  if (!validResume) isValid = false;

  const termsAccepted = document.getElementById('terms').checked;
  triggerError('terms', !termsAccepted);
  if (!termsAccepted) isValid = false;

  if (isValid) {
    alert('Validation Successful!');
    form.reset();
  }
});