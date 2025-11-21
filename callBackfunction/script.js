function showUserName(name, callback) {
    let UName = `hi the user name is:${name} and age is:${callback()}`
    console.log(UName)

}

showUserName('komal', function age() {
    return 25
})