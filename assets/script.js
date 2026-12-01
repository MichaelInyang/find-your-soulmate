var userName = document.querySelector("div.profile-section:nth-child(2) > div:first-child h3")
var profileHover = document.querySelector("div.profile-hover")

userName.addEventListener("mouseover", (event) => {
    profileHover.style.display = "block"
})
userName.addEventListener("mouseout", (event) => {
    profileHover.style.display = "none"
})
      
// let myVariable = 4
// console.log(myVariable)
//  console.log("cap"),
//  myVariable = {
//     serialNumber: 50,
//     productName: "viva",
//     amount : 0.008,
//      "expiryDate": "20/7/2027",
//      nafdacNumber: "008875",
//      manufactureAddress : "78 item road uyo",
 
// } 

//  console.log(myVariable),
//  console.log(myVariable > 7)
//  console.log(myVariable.amount)
//   console.log(typeof myVariable.manufacturingAddress)
//  console.log(typeof myVariable)
//  console.log(typeof(myVariable > 7))
//  console.log(typeof document. querySelector) 
//  console.log(typeof addEventListener)
//  console.log(typeof console.log)
//  document.write(myVariable) 
  let profileSections = document.getElementsByClassName("profile-section")
  console.log(profileSections)

  for (let profileSection of profileSections) {
      console.log("another profile Section:")
   }  console.log(profileSection.Children)

   for (let child of profileSection.Children) {
       if  (child.tagName == "DIV") {

            for(let ChilddofDiv of child.Children) {
                (ChilddofDiv.tagName == H3) {
                   ChilddofDiv.innerText = "Bella" {
                    
                   } 
                }
            }  
   }    }

               