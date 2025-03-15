

const allLevels = () =>{
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res=>res.json())
    .then(data=>levelBtn(data.data))
    
}

const levelBtn = (level)=>{
    const btnContainer = document.getElementById('btn-container');
    level.forEach(element => {
        const div = document.createElement('div');
        div.innerHTML = `
        
          <button class="btn btn-outline btn-primary text-sm"><i class="fa-solid fa-book-open"></i> ${element.lessonName}</button>
        
        `
        btnContainer.appendChild(div);
    });
}

allLevels ();

// (7) [{…}, {…}, {…}, {…}, {…}, {…}, {…}]
// 0
// : 
// {id: 101, level_no: 1, lessonName: 'Basic Vocabulary'}
// 1
// : 
// {id: 102, level_no: 2, lessonName: 'Everyday Words'}
// 2
// : 
// {id: 103, level_no: 3, lessonName: 'Intermediate Vocabulary'}
// 3
// : 
// {id: 104, level_no: 4, lessonName: 'Advanced Vocabulary'}
// 4
// : 
// {id: 105, level_no: 5, lessonName: 'Complex Words'}
// 5
// : 
// {id: 106, level_no: 6, lessonName: 'Mastering Vocabulary'}
// 6
// : 
// {id: 107, level_no: 7, lessonName: 'Mastering Vocabulary'}