var userName = document.querySelector("div.profile-section:nth-child(2) > div:first-child h3")
var profileHover = document.querySelector("div.profile-hover")

userName.addEventListener("mouseover", (event) => {
    profileHover.style.display = "block"
})
userName.addEventListener("mouseout", (event) => {
    profileHover.style.display = "none"
})
 

// let myVariable = 4
//  console.log(myVariable)
//   console.log("string")
//   myVariable = {
//      serialNumber: 980000,
//      productName: "visa",
//      amount: 0.008,
//      "expiryDate": "2027/12/1",
//      nafdacNumber: "008875",
//      manufactureAddress: "78 itam ikot-ekpene road uyo",


// }
// console.log(myVariabe),
// console.log(myVariable > 7)
// console.log(myVariable.amount)
// console.log(typeof myVariable.manufacturingAddress)
// console.log(typeof myVariable)
// console.log(typeof (myVariable > 7))
// console.log(typeof document. querySelector)
// console.log(typeof addEventListener)
// console.log(typeof console.log)
// document.write(myVariable)

let profileSections = document.getElementsByClassName("profile-section")
console.log(profileSections);
for (profileSection of profileSections) {
    console.log("another profileSection:")
    console.log(profileSection.children)
}




