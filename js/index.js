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
        
          <button onclick="levelByWord(${element.level_no})"  class="btn btn-outline btn-primary text-sm"><i class="fa-solid fa-book-open"></i> ${element.lessonName}</button>
        
        `;
    btnContainer.appendChild(div);
  });
};

const levelByWord = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => displayLevelByWord(data.data));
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
                <h1 class="font-semibold text-4xl">"${translate.meaning} / ${translate.pronunciation}"</h1>
                <span class="flex justify-between"><button class="btn btn-square bg-[#1A91FF10]">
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

allLevels();
// 0
// :
// {id: 5, level: 1, word: 'Eager', meaning: 'আগ্রহী', pronunciation: 'ইগার'}
// 1
// :
// {id: 19, level: 1, word: 'Sincere', meaning: 'সত্‍ / আন্তরিক', pronunciation: 'সিনসিয়ার'}
// 2
// :
// {id: 71, level: 1, word: 'Apple', meaning: 'আপেল', pronunciation: 'অ্যাপল'}
// 3
// :
// {id: 72, level: 1, word: 'Big', meaning: 'বড়', pronunciation: 'বিগ'}
// 4
// :
// {id: 73, level: 1, word: 'Cat', meaning: 'বিড়াল', pronunciation: 'ক্যাট'}
// 5
// :
// {id: 74, level: 1, word: 'Dog', meaning: 'কুকুর', pronunciation: 'ডগ'}
// 6
// :
// {id: 75, level: 1, word: 'Eat', meaning: 'খাওয়া', pronunciation: 'ইট'}
// 7
// :
// {id: 76, level: 1, word: 'Fast', meaning: 'দ্রুত', pronunciation: 'ফাস্ট'}
// 8
// :
// {id: 77, level: 1, word: 'Go', meaning: 'যাওয়া', pronunciation: 'গো'}
// 9
// :
// {id: 78, level: 1, word: 'Hot', meaning: 'গরম', pronunciation: 'হট'}
// 10
// :
// {id: 79, level: 1, word: 'Jump', meaning: 'লাফানো', pronunciation: 'জাম্প'}
// 11
// :
// {id: 80, level: 1, word: 'Run', meaning: 'দৌড়ানো', pronunciation: 'রান'}
// 12
// :
// {id: 81, level: 1, word: 'Ball', meaning: 'বল', pronunciation: 'বল'}
// 13
// :
// {id: 82, level: 1, word: 'Car', meaning: 'গাড়ি', pronunciation: 'কার'}
// 14
// :
// {id: 83, level: 1, word: 'Door', meaning: 'দরজা', pronunciation: 'ডোর'}
// 15
// :
// {id: 84, level: 1, word: 'Fish', meaning: 'মাছ', pronunciation: 'ফিশ'}
// 16
// :
// {id: 85, level: 1, word: 'Hat', meaning: 'টুপি', pronunciation: 'হ্যাট'}
// 17
// :
// {id: 86, level: 1, word: 'Milk', meaning: 'দুধ', pronunciation: 'মিল্ক'}
// 18
// :
// {id: 87, level: 1, word: 'Sun', meaning: 'সূর্য', pronunciation: 'সান'}
// 19
// :
// {id: 88, level: 1, word: 'Toy', meaning: 'খেলনা', pronunciation: 'টয়'}
// 20
// :
// {id: 89, level: 1, word: 'Tree', meaning: 'গাছ', pronunciation: 'ট্রি'}
// 21
// :
// {id: 90, level: 1, word: 'Water', meaning: 'পানি',
