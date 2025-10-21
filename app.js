// JavaScript to toggle the menu
document.addEventListener('DOMContentLoaded', function () {
    const menu = document.querySelector('.nav-elements-container');
    const menuBtn = document.querySelector('.menu-btn');
    const menuBtn2 = document.querySelector('.menu-btn-2');
    const navElements = document.querySelectorAll('.nav-list li');

    // when nav element is clicked hide menu box
    navElements.forEach(navLink => {
        navLink.addEventListener("click", function () {
            menu.classList.toggle('active');
            menuBtn2.classList.add('hidden'); // Hide close button
            menuBtn.classList.remove('hidden'); // Show menu button
        })
    });

    // Menu open button click
    menuBtn.addEventListener('click', function () {
        menu.classList.toggle('active');
        menuBtn.classList.add('hidden'); // Hide menu button
        menuBtn2.classList.remove('hidden'); // Show close button
    });

    // Menu close button click
    menuBtn2.addEventListener('click', function () {
        menu.classList.toggle('active');
        menuBtn2.classList.add('hidden'); // Hide close button
        menuBtn.classList.remove('hidden'); // Show menu button
    });
});

// js logic for FAQs
document.addEventListener("DOMContentLoaded", function () {
    const questionBoxes = document.querySelectorAll(".question-wrap");

    questionBoxes.forEach(questionBox => {
        const plusIcon = questionBox.querySelector("#plus-icon");
        const answer = questionBox.querySelector(".answer");

        questionBox.addEventListener("click", () => {
            answer.classList.toggle("hidden");
            plusIcon.classList.toggle("active");
        });
    })
})