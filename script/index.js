// Lesson Button Create
let loadLeasons = () => {
  const url = "https://openapi.programming-hero.com/api/levels/all";
  fetch(url)
    .then((rcv) => rcv.json())
    .then((leson) => {
      displayLeason(leson.data);
    });
};

let displayLeason = (data) => {
  
  let labelContainer = document.getElementById("lesson-container");
  for (let value of data) {
    let newDiv = document.createElement("div");
    newDiv.innerHTML = `
              <button id="lesson-btn-${value.level_no}"
              onclick="lessonClickd(${value.level_no})" 
              class="btn btn-outline btn-primary mr-3 all-click">
                <i class="fa-solid fa-book-open"></i> Lesson - ${value.level_no}
              </button>
   
  `;

    labelContainer.appendChild(newDiv);
  }
};
loadLeasons();

// Lesson Button Click and Lesson Show
let activeBtn=()=>{
let activeClick = document.querySelectorAll(".all-click");
activeClick.forEach(remove=>remove.classList.remove("btnColor"))

}

let lessonClickd = (lessonShow) => {
  let linkApi = `https://openapi.programming-hero.com/api/level/${lessonShow}`;

  fetch(linkApi)
    .then((link) => link.json())
    .then((rcv) => {
      activeBtn();
      let lessonBtn = document.getElementById(`lesson-btn-${lessonShow}`);
      lessonBtn.classList.add("btnColor")      
      displyLesson(rcv.data);
    });

  let displyLesson = (lessons) => {
    let lessonDiv = document.getElementById("label-container");
    lessonDiv.innerHTML = "";
    if (lessons.length == 0) {
      lessonDiv.innerHTML = `
    <div class="col-span-full my-5 text-center">
        <p class="bangla-font text-xl"> কোনো Lesson নাই</p>
        <h3 class="text-2xl font-bold mt-5">পরবর্তি Lesson Select করুন।</h3>
      </div>
    
    `;
    }

    lessons.forEach((lesson) => {
      let createLesson = document.createElement("div");

      createLesson.innerHTML = `
      <div class="bg-white rounded-xl p-5 justify-center text-center flex-1">
        <div class="top-section">
          <h2 class="text-2xl font-bold">${
            lesson.word ? lesson.word : "! তথ্য পাওয়া যায়নি"
          }</h2>
          <p class=" my-3 ">Meaning / Pronunciation</p>
          <p class="bangla-font text-3xl ">${
            lesson.meaning ? lesson.meaning : "! তথ্য পাওয়া যায়নি"
          } / ${
        lesson.pronunciation ? lesson.pronunciation : "! তথ্য পাওয়া যায়নি"
      }</p>
        </div>
        <div class="bottom-section flex justify-between mt-3">
          <div
            class="hover:bg-slate-300 erorr cursor-pointer bg-gray-200 p-3 w-10 flex items-center justify-center rounded-sm"
          >
            <i class="fa-solid fa-triangle-exclamation "></i>
          </div>
          
          <div
            class="hover:bg-slate-300 sound cursor-pointer bg-gray-200 p-3 w-10 flex items-center justify-center rounded-sm"
          >
            <i class="fa-solid fa-volume-high"></i>
          </div>
        </div>
      </div>
`;
      lessonDiv.append(createLesson);
    });
  };
};
