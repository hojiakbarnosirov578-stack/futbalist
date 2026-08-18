fetch("https://raw.githubusercontent.com/johnnyteacher70-code/data_f24/refs/heads/main/data.json")
.then(javob=> javob.json())
.then(malumot => console.log(malumot));
