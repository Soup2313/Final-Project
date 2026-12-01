const content_box = document.querySelector('.content_box');
const icon_btn = document.querySelector('.icon_btn');
const Alert_msg = document.querySelector('.Alert_msg');

Alert_msg.addEventListener('click', () => {
    content_box.style.display = 'block';
});

icon_btn.addEventListener('click', () => {
    content_box.style.display = 'none';
});