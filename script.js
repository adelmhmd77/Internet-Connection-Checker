let title = document.querySelector('.title');
let ul = document.querySelector('ul');
let reload = document.querySelector('.reload');

window.onload = function(){
    if(window.navigator.onLine){
        online();
    }else{
        ofline();
    }
};

window.addEventListener('online', function(){
    online();
});
window.addEventListener('offline', function(){
    ofline();
});


reload.onclick = function(){
    window.location.reload();
}


function online(){
 title.innerHTML = ' Online Now';
 title.style.color = 'green';
 ul.classList.add('hide');
 reload.classList.add('hide');

};

function ofline(){
 title.innerHTML = ' Offline Now';
  title.style.color = '#666';
 ul.classList.remove('hide');
 reload.classList.remove('hide');

}