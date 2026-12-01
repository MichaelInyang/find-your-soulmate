var userName = document.querySelector("div.profile-section:nth-child(2) > div:first-child h3")
var profileHover = document.querySelector("div.profile-hover")

userName.addEventListener("mouseover", (event) => {
    profileHover.style.display = "block"
})
userName.addEventListener("mouseout", (event) => {
    profileHover.style.display = "none"
})
                        