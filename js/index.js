const allLevels = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => levelBtn(data.data));
};

const levelBtn = (level) => {
  const btnContainer = document.getElementById("btn-container");
  level.forEach((element) => {
    const div = document.createElement("div");
    div.innerHTML = `
        
          <button id="btn-${element.level_no}" onclick="levelByWord(${element.level_no})"  class="btn btn-outline btn-primary text-sm"><i class="fa-solid fa-book-open"></i> ${element.lessonName}</button>
        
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
    const div = document.createElement('div');
   cardContainer.innerHTML = ` 
   
        <span class="col-span-full " >
            <img class="w-20 h-20 mx-auto" src="assets/alert-error.png" alt="">
            <p class="text-xs space-y-2 text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h1 class="font-medium text-4xl">নেক্সট Lesson এ যান</h1>
        </span>
   `
   cardContainer.appendChild(div);

    return;
  }

  cardContainer.innerHTML = "";
  word.forEach((translate) => {
    const div = document.createElement("div");

    div.innerHTML = `
    <div class="bg-white rounded-md p-5 space-y-3">
                <h1 class="font-bold text-4xl">${translate.word}</h1>
                <h1>Meaning/Pronounciation</h1>
                <h1 class="font-semibold text-4xl">"${translate.meaning === null || undefined ? 'উত্তর নেই':translate.meaning} / ${translate.pronunciation}"</h1>
                <span class="flex justify-between"><button id = "info" class="btn btn-square bg-[#1A91FF10]">
                    <i class="fa-solid fa-circle-info"></i>
                  </button>
                  <button class="btn btn-square bg-[#1A91FF10]">
                    <i class="fa-solid fa-volume-high"></i>
                  </button>
                </span>

            </div>
    `
    cardContainer.appendChild(div);
  });
};


// word details
const detailsWord = (id)=>{
    
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    fetch(url)
    .then(res =>res.json())
    .then(data=> console.log(data));
}


allLevels();


// // data": {
// "word": "Eager",
// "meaning": "আগ্রহী",
// "pronunciation": "ইগার",
// "level": 1,
// "sentence": "The kids were eager to open their gifts.",
// "points": 1,
// "partsOfSpeech": "adjective",
// "synonyms": [
// "enthusiastic",
// "excited",
// "keen"
// ],
// "id": 5
// }