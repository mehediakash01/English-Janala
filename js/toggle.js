

document.getElementById('logout-btn').addEventListener('click',(e)=>{
   e.preventDefault();

    document.getElementById('hero').style.display = 'flex';
    document.getElementById('navbar').classList.add('hidden')
    document.getElementById('vocabulary').classList.add('hidden')
    document.getElementById('feq').classList.add('hidden')
    
    document.getElementById('name').value = '';
    document.getElementById('password').value = '';
})