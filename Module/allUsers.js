async function allUsers() {
    let data = await fetch('./index.json')
    let result = await data.json()
    return result
}

let userName = 'User 1'

export { allUsers, userName }