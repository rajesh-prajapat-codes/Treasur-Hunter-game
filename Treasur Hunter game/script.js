  const story = document.getElementById("story");
  const choices = document.getElementById("choices");
  const imageBox = document.getElementById("imageBox");

  function showChoices(options, showImages=false) {
    choices.innerHTML = "";
    if (showImages) {
      options.forEach(opt => {
        let box = document.createElement("div");
        box.className = "option-box";
        box.innerHTML = `<img src="${opt.img}" alt="${opt.text}">`;
        let btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerText = opt.text;
        btn.onclick = opt.action;
        box.appendChild(btn);
        choices.appendChild(box);
      });
    } else {
      options.forEach(opt => {
        let btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerText = opt.text;
        btn.onclick = opt.action;
        choices.appendChild(btn);
      });
    }
  }

  function playAgainButton() {
    let btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = "🔄 Play Again";
    btn.onclick = startGame;
    choices.appendChild(btn);
  }

  function startGame() {
    story.innerText = "Do you want to play a game?";
    imageBox.innerHTML = `<img src="images/start.jpg" alt="start">`;
    showChoices([
      { text: "Yes", action: choosePath },
      { text: "No", action: () => { story.innerText = "Okay, maybe next time!"; choices.innerHTML=""; imageBox.innerHTML=""; } }
    ]);
  }

  function choosePath() {
    story.innerText = "What do you want to choose, the road or the jungle?";
    imageBox.innerHTML = "";
    showChoices([
      { text: "Road", img: "images/road.jpg", action: roadPath },
      { text: "Jungle", img: "images/jungle.jpg", action: junglePath }
    ], true);
  }

  function roadPath() {
    story.innerText = "Do you want to go by bicycle or by car?";
    imageBox.innerHTML = `<img src="images/road.jpg" alt="road">`;
    showChoices([
      { text: "Car", action: () => { 
          story.innerText = "The car's engine has broken down. Game over."; 
          imageBox.innerHTML = `<img src="images/car-broken.jpg">`; 
          choices.innerHTML=""; 
          playAgainButton();
      }},
      { text: "Bicycle", action: cyclePath }
    ]);
  }

  function cyclePath() {
    story.innerText = "Now do you want to go through the cave or the river?";
    imageBox.innerHTML = `<img src="images/bicycle.jpg">`;
    showChoices([
      { text: "Cave", img: "images/cave.jpg", action: caveBox },
      { text: "River", img: "images/river.jpg", action: () => { 
          story.innerText = "There is a crocodile in the river. Game over."; 
          imageBox.innerHTML = `<img src="images/crocodilesjpg.jpg">`; 
          choices.innerHTML = ""; 
          playAgainButton();
      }}
    ], true);
  }

  function caveBox() {
    story.innerText = "Choose box 1 or box 2";
    imageBox.innerHTML = "";
    showChoices([
      { text: "Box 1", img: "images/box.jpg", action: () => { 
          story.innerText = "🎉 You found the treasure. You win!";
          imageBox.innerHTML = `<img src="images/Treaser.jpg">`;  
          choices.innerHTML = "";
          playAgainButton();
      }},
      { text: "Box 2", img: "images/box.jpg", action: () => { 
          story.innerText = "❌ This box is empty. Game over.";
          imageBox.innerHTML = `<img src="images/empty.jpg">`;  
          choices.innerHTML = "";
          playAgainButton();
      }}
    ], true);
  }

  function junglePath() {
    story.innerText = "Do you want to go through the cave or the river?";
    imageBox.innerHTML = "";
    showChoices([
      { text: "Cave", img: "images/cave.jpg", action: caveBox },
      { text: "River", img: "images/river.jpg", action: () => { 
          story.innerText = "There is a crocodile in the river. Game over."; 
          imageBox.innerHTML = `<img src="images/crocodilesjpg.jpg">`; 
          choices.innerHTML = ""; 
          playAgainButton();
      }}
    ], true);
  }

  startGame();