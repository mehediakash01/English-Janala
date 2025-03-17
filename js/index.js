
const showLoader = ()=>{
    document.getElementById('loader').classList.remove('hidden');
    document.getElementById('card-container').classList.add('hidden');
}
const hideLoader = ()=>{
    document.getElementById('loader').classList.add('hidden');
    document.getElementById('card-container').classList.remove('hidden');
}
const allLevels = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => levelBtn(data.data));
};

const loginBtn = ()=>{


    
}

document.getElementById('loginBtn').addEventListener('click', (e) => {
    e.preventDefault();  

    const name = document.getElementById('name').value.trim();
    const pin = document.getElementById('password').value.trim();
    const convertedPin = parseInt(pin);  

    if(name){
        if(convertedPin===123456){
            
        Swal.fire({
            position: "center",
            icon: "success",
            title: "Login Successful",
            showConfirmButton: false,
            timer: 1500
        })

            document.getElementById('hero').classList.add('hidden')
            document.getElementById('navbar').classList.remove('hidden')
            document.getElementById('vocabulary').classList.remove('hidden')
            document.getElementById('feq').classList.remove('hidden')
      

        
            
            document.getElementById('name').value = '';
            document.getElementById('password').value = '';

        }
        else{
            alert('Incorrect pin');
            
        }

    }

    else{
        alert('Enter Your Name');
        
    }

   
});




const levelBtn = (level) => {
  const btnContainer = document.getElementById("btn-container");
  level.forEach((element) => {
    const div = document.createElement("div");
    div.innerHTML = `
        
          <button id="btn-${element.level_no}" onclick="levelByWord(${element.level_no})"  
          class="btn btn-outline btn-primary text-sm"><i class="fa-solid fa-book-open"></i>lesson-${element.level_no}</button>
        
        `;
    btnContainer.appendChild(div);
  });
};

const removeActive= ()=>{
    const active = document.getElementsByClassName('active');
  
    for(let btn of active){
        btn.classList.remove('active');
    }
}


const levelByWord = (id) => {
    showLoader ()
  const url = `https://openapi.programming-hero.com/api/level/${id}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
        removeActive ()
        const btnId = `btn-${id}`;
        const clickedItem =document.getElementById(btnId);
        
        clickedItem.classList.add('active');


        displayLevelByWord(data.data)
        
    })
        
   
};

const displayLevelByWord = (word) => {
    
  const cardContainer = document.getElementById("card-container");


  if (word.length===0){
    alert('No Word Found');
    const div = document.createElement('div');
   cardContainer.innerHTML = ` 
   
        <span class="col-span-full " >
            <img class="w-20 h-20 mx-auto" src="assets/alert-error.png" alt="">
            <p class="text-xs space-y-2 text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h1 class="font-medium text-4xl">নেক্সট Lesson এ যান</h1>
        </span>
   `
   cardContainer.appendChild(div);
   hideLoader ();

    return;
  }

  cardContainer.innerHTML = "";
  word.forEach((translate) => {
    const div = document.createElement("div");

    div.innerHTML = `
    <div class="bg-white h-full hover:bg-[#EDF7FF]  rounded-md p-5 space-y-3">
                <div class =" p-8 space-y-4">
                    <h1 class="font-bold text-4xl">${translate.word}</h1>
                    <h1>Meaning/Pronounciation</h1>
                    <h1 class="font-semibold text-4xl">"${translate.meaning === null || undefined ? 'উত্তর নেই':translate.meaning} / ${translate.pronunciation}"</h1>
                    
                </div>
                <span class="flex justify-between"><button  onclick="detailsWord(${translate.id})" id ="info-${translate.id}" class="btn btn-square bg-[#1A91FF10]">
                    <i class="fa-solid fa-circle-info"></i>
                  </button>
                  <button onclick ="pronounceWord(${translate.id})" class="btn btn-square bg-[#1A91FF10]">
                    <i class="fa-solid fa-volume-high"></i>
                  </button>
                </span>

            </div>
    `
    cardContainer.appendChild(div);
    hideLoader ();
   
  });
};


// speaking
const pronounceWord = (pronounce)=>{
    
    const url =`https://openapi.programming-hero.com/api/word/${pronounce}`;
    fetch(url)
    .then (res=>res.json())
    .then(data=>speakingWord(data.data));
    


}
const speakingWord = (word)=>{

    const utterance = new SpeechSynthesisUtterance(word.word);
    utterance.lang = 'en-EN'; // Japanese
    window.speechSynthesis.speak(utterance);
  

}



// word details
const detailsWord = (id)=>{
    
    
    const infoBtn = document.getElementById(`info-${id}`) ;
  
    
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    fetch(url)
    .then(res =>res.json())
    .then(data=> displayDetailsWord(data.data));
}


const displayDetailsWord=(modal)=>{
   
    const modalContent = document.getElementById('modal_content');
    modalContent.innerHTML = '';

const div = document.createElement('div');

div.innerHTML = `
<div class ="border-2 h-full border-[#EDF7FF] p-3 space-y-5  " >
    
    <h1 class ="font-bold text-3xl">${modal.word} (<i class="fa-solid fa-microphone-lines"></i> : ${modal.pronunciation}) </h1>
    <h2 class ="font-semibold text-2xl"> meaning <br>  ${modal.meaning == null || modal.meaning === '' || modal.meaning === ' ' ? "উত্তর নেই" : modal.meaning} </h2>
    <h2 class ="font-semibold text-2xl"> Example <br>  ${modal.sentence} </h2>
   
     <h2 class="font-semibold text-2xl">
        সমার্থক শব্দ গুলো <br>
        <span class=" flex gap-2 ">
       ${modal.synonyms.map(synonym => `<span class="synonym bg-[#D7E4EF] p-2 rounded-md">${synonym == null || synonym === " " || synonym === ""? " ": synonym}</span>`).join(' ')}
        </span>
      </h2>
</div>
        <button id="closeBtn"  class="btn bg-[#3D26C7] text-white"> Complete Learning</button>

`;
div.classList.add('space-y-5');
modalContent.appendChild(div);
   document.getElementById('closeBtn').addEventListener('click',()=>{
    document.getElementById('modal_Id').close()
    
   });
   document.getElementById('modal_Id').showModal();
   
   
}






allLevels();
