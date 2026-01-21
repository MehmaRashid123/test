function handle (){
    const input= document.getElementById('input')
    const list = document.getElementById('list')

    const li = document.createElement('li')

    li.innerText=input.value
    input.value=''

    list.appendChild(li)
}