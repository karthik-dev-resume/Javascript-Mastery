// switch case checks the base conditon on the value

const accountBalance = 100;

switch (accountBalance) {
  case accountBalance > 1 && accountBalance < 10:
    console.log("account has least value");
    break;
  case 1:
    console.log("account has no value");
    break;
  case 100:
    console.log("account has high value");
    break;
  default:
    console.log("accountBalance");
}

// here if break is not added , all the other flow is executed except default
