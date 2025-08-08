"use strict";
/*
ЗАДАЧА:
Создайте игру "Собери алфавит"

ПОДСКАЗКИ:

1-Не думайте о сокращении кода. Если будет очень много повторений однотипного кода - это нормально. Первая задача понимать логику языка, а только после оптимизировать его.
2-Помните про методы переноса элемента из одного места в другое(before, after и т.д.)
3-Помните про свойства, получения соседних элементов (previousElementSibling, previousElementSibling и т.д)

*/
const arrBut = document.querySelectorAll(".boxes__box")
const audioClick = new Audio("audio/Mountain Audio - Menu Click.mp3")
const audioWin = new Audio("audio/huge win.wav")
let newArr

for(let i = 0; i < arrBut.length; i++){
    arrBut[i].addEventListener(`click`, () => {
        if(arrBut[i].previousElementSibling != null){
            arrBut[i].previousElementSibling.before(arrBut[i])
            audioClick.play()
            newArr = document.querySelectorAll(".boxes__box")
        }
        else if(arrBut[i].nextElementSibling !=null){
            arrBut[i].nextElementSibling.after(arrBut[i])
            audioClick.play()
            newArr = document.querySelectorAll(".boxes__box")
        }
        if(newArr[0].classList.contains("box_a") && newArr[1].classList.contains("box_b") && newArr[2].classList.contains("box_c") && newArr[3].classList.contains("box_d") && newArr[4].classList.contains("box_e") && newArr[5].classList.contains("box_f"))
        {
            audioWin.play()
        }
    })

}
