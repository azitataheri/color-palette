const body = document.querySelector('body');
const container = document.querySelector('.container')
const generateColors = document.querySelectorAll('.generate__color')
const generate = document.querySelector('.generate')
const greenBtn = document.querySelector('.default__colors-green')
const redBtn = document.querySelector('.default__colors-red')
const modeSwitch = document.querySelector('.header__theme-toggle')



// handle colors
const colorHandler = (event) => {

    //create random colors
    let randomHexNumber = '#' + Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0');
    randomHexNumber = randomHexNumber.replace('#', '')


    // convert to rgb code
    const r = parseInt(randomHexNumber.substring(0, 2), 16)
    const g = parseInt(randomHexNumber.substring(2, 4), 16)
    const b = parseInt(randomHexNumber.substring(4, 6), 16)


    // change palette color
    event.target.style.backgroundColor = `rgb(${r},${g},${b})`


    // add colors hex number to div
    generateColors.forEach(generateColor => {
        if (event.target === generateColor) {

            // by click on color divs create hex number span element
            generateColor.innerHTML = `<span>${'#' + randomHexNumber.toUpperCase()}</span>`


            // add hex number to bottom of palette
            container.nextElementSibling.innerHTML = `HEX: <span>${'#' + randomHexNumber.toUpperCase()}</span>`
            container.nextElementSibling.classList.add('generate__sibling')
            generateColor.children[0].classList.add('generate__hex')
            generateColor.children[0].style.color = `rgb(${r},${g},${b})`
        } else {
            generateColor.innerHTML = ''
        }
    })
}




// change first color's div to green by click on green button
const greenColorHandler = () => {
    generate.children[0].style.backgroundColor = '#0d973b'
    generate.children[0].style.border = '2px solid #d8d5d5ff'
}
greenBtn.addEventListener('click', greenColorHandler)





// change first color's div to red by click on red button
const redColorHandler = () => {
    generate.children[0].style.backgroundColor = '#f10202'
    generate.children[0].style.border = '3px solid #d8d5d5ff'
}
redBtn.addEventListener('click', redColorHandler)




// swich theme
const switchThemeHandler = () => {
    body.classList.toggle('dark-theme')
    modeSwitch.classList.toggle('dark-theme')
}
modeSwitch.addEventListener('click', switchThemeHandler)



generateColors.forEach(generateColor => {
    generateColor.addEventListener('click', colorHandler)
})
