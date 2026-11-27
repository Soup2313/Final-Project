// main.js

const content_box = document.querySelector('.content_box');
const icon_btn = document.querySelector('.icon_btn');
const Alert_msg = document.querySelector('.Alert_msg');

Alert_msg.onclick = () =>
{
    content_box.style.display = 'block';
}

icon_btn.onclick = () =>
{
    content_box.style.display = 'none';
}