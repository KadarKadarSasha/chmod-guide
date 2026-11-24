let userInput = prompt("Введіть цифру доступу до ОС");

switch (userInput) {
  case "0":
    console.log('У вас доступ: "---" ');
    break;
  case "1":
    console.log('У вас доступ: "--x" ');
    break;
  case "2":
    console.log('У вас доступ: "-w-" ');
    break;
  case "3":
    console.log('У вас доступ: "-wx" ');
    break;
  case "4":
    console.log('У вас доступ: "r--" ');
    break;
  case "5":
    console.log('У вас доступ: "r-x" ');
    break;
  case "6":
    console.log('У вас доступ: "rw-" ');
    break;
  case "7":
    console.log('У вас доступ: "rwx" ');
    break;
  default:
    console.log("Ведіть валідну цифру від 0 до 7");
}
