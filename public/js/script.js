
let settingButtonEl

function displaySettings(el) {
   settingButtonEl = el
   el.nextElementSibling.style.display = 'flex'
   document.querySelector('.cancel-div').style.display = 'block'
}

function removeSettings() {
   settingButtonEl.nextElementSibling.style.display = 'none'
   document.querySelector('.cancel-div').style.display = 'none'
}

function displayMySettings() {
   document.querySelector('.mySettings').style.display = 'flex'
   document.querySelector('.my-cancel-div').style.display = 'block'
}

function removeMySettings() {
   document.querySelector('.mySettings').style.display = 'none'
   document.querySelector('.my-cancel-div').style.display = 'none'
}

function scrollToBottom() {
   const chatContainer = document.querySelector('.mp-main')
   chatContainer.scrollTop = chatContainer.scrollHeight
}

function sendMessage() {
   const chatContainer = document.querySelector('.mp-main')
   const messageData = document.querySelector('#messagingInput').value
   if(!messageData) return
   const time = new Date().getTime()
   const newDiv = document.createElement('div')
   newDiv.classList.add('message-card')
   newDiv.innerHTML = `
      <div class="mc-info">
         <img src="/imgs/our-user.jpg">
         <div class="mc-name">Samip Tiwari</div>
         <div class="mc-date">${time}</div>
      </div>
      <div class="mc-message">
         <p>${messageData}</p>
      </div>
   `
   chatContainer.appendChild(newDiv)
   scrollToBottom()
   document.querySelector('#messagingInput').value = ''
}

document.querySelector('#messagingInput').addEventListener('keydown', (e) => {
   if(e.key === 'Enter'){
      sendMessage()
   }
})


function cancelSessionMessage(e) {
   const sessionDiv = e.parentElement.parentElement
   sessionDiv.style.display = 'none'
}

