var userName = document.querySelector("div.profile-section:nth-child(2) > div:first-child h3")
var profileHover = document.querySelector("div.profile-hover")

userName.addEventListener("mouseover", (event) => {
    profileHover.style.display = "block"
})
userName.addEventListener("mouseout", (event) => {
    profileHover.style.display = "none"
})

// let myVariable = 4;

// console.log(myVariable);
// console.log("me-and-you");
// let manual = { 
//     serialNumber: 200,
//     productName: "oliver",
//     amount: 500.50,
//     expiryDate: "19/11/2099",
//     nafdacNumber: 6767,
//     manufacturingAddress: "30 igbo street mbo",
// }

// console.log(manual);

// console.log(myVariable > 7);
// console.log(manual.amount);
// console.log(typeof manual.manufacturingAddress);
// console.log(typeof manual);
// console.log(typeof (myVariable > 7));
// console.log(typeof myVariable);
// console.log(typeof document.querySelector);
// console.log(typeof userName.addEventListener);
// console.log(typeof console.log);

// document.write(myVariable > 7);
// document.write(manual.amount);
// document.write(typeof manual.manufacturingAddress);
// document.write(typeof manual);
// document.write(typeof (myVariable > 7));
// document.write(typeof myVariable);
// document.write(typeof document.querySelector);
// document.write(typeof userName.addEventListener);
// document.write(typeof console.log);

let profileSections = document.getElementsByClassName("profile-section");
console.log(profileSections);

for (let profileSection of profileSections) {
    console.log("another profile section:")
    console.log(profileSection.children)
}




