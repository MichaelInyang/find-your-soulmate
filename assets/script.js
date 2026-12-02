var userName = document.querySelector("div.profile-section:nth-child(2) > div:first-child h3")
var profileHover = document.querySelector("div.profile-hover")

userName.addEventListener("mouseover", (event) => {
    profileHover.style.display = "block"
})
userName.addEventListener("mouseout", (event) => {
    profileHover.style.display = "none"
})

let profileSections = document.getElementsByClassName("profile-section")
console.log(profileSections)

for (let profileSection of profileSections) {
    console.log("another profile section:")
    console.log(profileSection.children)

    for (let child of profileSection.children) {
        if (child.tagName == "DIV") {
            for (let childOfDiv of child.children) {
                if (childOfDiv.tagName == "H3") {
                    childOfDiv.innerText = "<JavaScript name change>"
                }
            }
        }
    }
}

// a simpler way to select the same element
var nameElement = document.querySelector(".profile-section:nth-child(2) > div > h3")
nameElement.style.color = "#CC4141";
