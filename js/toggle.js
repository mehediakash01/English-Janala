document.getElementById('loginBtn').addEventListener('click',(e)=>{

    document.getElementById('hero').classList.add('hidden')
    document.getElementById('navbar').classList.remove('hidden')
    document.getElementById('vocabulary').classList.remove('hidden')
    document.getElementById('feq').classList.remove('hidden')
})
document.getElementById('logout-btn').addEventListener('click',(e)=>{

    document.getElementById('hero').style.display = 'flex';
    document.getElementById('navbar').classList.add('hidden')
    document.getElementById('vocabulary').classList.add('hidden')
    document.getElementById('feq').classList.add('hidden')
})
