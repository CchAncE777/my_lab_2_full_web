let img_array = ["img/1.jpg", "img/2.jpg", "img/3.jpg"]
let img = document.getElementById('img')
let left_button = document.getElementById('left_button')
let right_button = document.getElementById('right_button')
let currentIndex = 0

function newImage(index) {
    currentIndex = index
    img.src = img_array[currentIndex]
}

function right_image() {
    if (currentIndex == img_array.length - 1) {
        newImage(0)
    } else {
        newImage(currentIndex + 1)
    }
}

function left_image() {
    if (currentIndex <= 0) {
        currentIndex = img_array.length - 1
        newImage(img_array.length - 1)
    } else {
        newImage(currentIndex - 1)
    }
}

newImage(0)
document.getElementById('right_button').onclick = right_image
document.getElementById('left_button').onclick = left_image