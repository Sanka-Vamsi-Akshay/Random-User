const photo = document.querySelector("#photo")
const name = document.querySelector("#name")
const gender = document.querySelector("#gender")
const email = document.querySelector("#email")

async function getData() {
    const data = await fetch("https://randomuser.me/api")
    const users = await data.json()
    const res = users.results[0]
    console.log(res)
    photo.src=res.picture.large
    name.innerHTML=`${res.name.title}. ${res.name.first} ${res.name.last}`
    gender.innerHTML=res.gender
    email.innerHTML=res.email
}

getData()