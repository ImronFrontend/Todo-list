const elForm = document.querySelector("form");

const elInput = document.querySelector(".input");

const elMessage = document.querySelector(".message");

const elList = document.querySelector(".list");

elForm.addEventListener('submit', (event)=> {
    event.preventDefault();
    const inputValue = elInput.value.trim();
    if(!inputValue)
        return (elMessage.textContent = "Пожалуйста, заполните поле.!!!");

     elMessage.textContent = "";
     elList.innerHTML += `
     <li>
      <p>${inputValue}</p>

      <div class="items">
        <p>02.04.2026</p>
        <button>Edit</button>
        <button>Delete</button>
      </div>

    </li>
     `;

    console.log(inputValue);

    elInput.value = "";
    
});