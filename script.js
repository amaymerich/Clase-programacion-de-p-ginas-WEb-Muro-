function getTimestamp(){
    const now = new Date();
    const hours = now.getHours().toString().padStart(2,'0');
    const minutes = now.getMinutes().toString().padStart(2,'0');
    return `${hours}:${minutes}`;
}

document.addEventListener('DOMContentLoaded', function(){
    const tweetForm = document.getElementById('tweetForm');
    const tweetsContainer = document.getElementById('tweets');

    tweetForm.addEventListener("submit", function(event){
        event.preventDefault();

        const usernameInput = document.getElementById("username");
        const tweetInput = document.getElementById('tweetContent');

        const tweetElement = document.createElement('div');
        tweetElement.classList.add('tweet');
        const paragraph = document.createElement('p');
        const author = document.createElement('strong');
        const timestamp = document.createElement('span');

        author.textContent = usernameInput.value + ':';
        timestamp.classList.add('timestamp');
        timestamp.textContent = getTimestamp();
        paragraph.append(author, ' ' + tweetInput.value + ' ', timestamp);
        tweetElement.append(paragraph);
        tweetsContainer.insertBefore(tweetElement, tweetsContainer.firstChild);


        usernameInput.value = '';
        tweetInput.value = '';

    })
    
})