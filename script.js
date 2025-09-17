const jokes = document.querySelector('#jokes');
const savedList = document.querySelector('#savedList');
const button = document.querySelector('button');
const loader = document.querySelector('#loader');

const getDadJoke = async () => {
    try {
        const config = { headers: { Accept: 'application/json' } };
        const res = await axios.get('https://icanhazdadjoke.com/', config);
        return res.data.joke;
    } catch (err) {
        return "Oops! Couldn't fetch a joke.";
    }
};

const addNewJoke = async () => {
    loader.style.display = 'block';
    const jokeText = await getDadJoke();
    loader.style.display = 'none';

    const newLI = document.createElement('li');
    newLI.textContent = jokeText;

    jokes.innerHTML = '';
    jokes.append(newLI);

    const keepBtn = document.createElement('button');
    keepBtn.textContent = 'Keep';
    keepBtn.style.fontSize = '0.6rem'
    keepBtn.style.marginLeft = '10px';
    keepBtn.style.width = '35px';
    keepBtn.style.height = '20px';
    keepBtn.style.backgroundColor = '#3838ca';
    keepBtn.style.color = '#ffff';
    keepBtn.onclick = () => saveJoke(jokeText);

    newLI.appendChild(keepBtn);
};
const showToast = (message) => {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500); // hides after 2.5s
};

const saveJoke = (text) => {
    // Checks if the joke is already saved
    const existingJokes = Array.from(savedList.children).map(li => li.firstChild.textContent.trim());

    if (existingJokes.includes(text.trim())) {
        showToast("You've already saved this joke!");
        return;
    }

    // it saves if it is not duplicated
    const savedItem = document.createElement('li');
    savedItem.textContent = text;

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'remove';
    removeBtn.classList.add('remove-btn');
    removeBtn.onclick = () => savedItem.remove();

    savedItem.appendChild(removeBtn);
    savedList.appendChild(savedItem);
};


button.addEventListener('click', addNewJoke);
