const familiya = prompt('familiyangizni kiriting');
const ism = prompt('ismingizni kiriting');
const yosh = prompt('yoshingizni kiriting');


document.querySelector('#familiya').textContent = familiya;
document.querySelector('#name').textContent = ism;
document.querySelector('#age').textContent= yosh;

let users = prompt('xohlaysizmi sizning xarivingiz kichik yoki katta bolishing? katta bolishi uchun 1 ni bosing, kichik boshishi uchun 2 ni bosing:')
if(users <= 1){
    document.querySelector('#familiya').textContent = familiya.toUpperCase()
    document.querySelector('#name').textContent = ism.toUpperCase()
    document.querySelector('#age').textContent = yosh.toLocaleUpperCase()
}if(user <= 2){
    document.querySelector('#familiya').textContent = familiya.toLocaleLowerCase()
    document.querySelector('#name').textContent = ism.toLowerCase()
    document.querySelector('#age').textContent = yosh.toLocaleLowerCase()
}