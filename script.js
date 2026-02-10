let time  = gsap.timeline();

time.to('#menu',{
    right: '0%',
    duration: 0.5
});
time.from('#menu h2',{
    x: 30,
    opacity: 0,
    stagger: 0.25
})
time.from('#menu i',{
    opacity: 0
})
time.pause();
let main = document.querySelector('#main i');

main.addEventListener('click',function(){
    time.play();
})

let close = document.querySelector('#menu i');
close.addEventListener('click',function(){
    time.reverse();
})
