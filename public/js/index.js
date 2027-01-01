const shadow = document.getElementById('shadow')
const addBook = document.getElementById('add-book')
const popup = document.getElementById('popup')


addBook.addEventListener('click', (event)=>{
    event.stopPropagation();
    if(shadow.classList.contains("scale-down-center")){
        shadow.classList.remove('scale-down-center')
    }
    shadow.classList.add('scale-up-center')
})


shadow.addEventListener('click', (event)=>{
    event.stopPropagation();
    shadow.classList.remove('scale-up-center')
    shadow.classList.add('scale-down-center')
}, false)

popup.addEventListener('click', (event)=>{
    event.stopPropagation()
})