
        // 1. Update Header Greeting on Button Click
        const greetingHeader = document.getElementById('greeting');
        const nameInput = document.getElementById('name-input');
        const greetBtn = document.getElementById('greet-btn');

        greetBtn.addEventListener('click', () => {
            const userName = nameInput.value.trim();
            if (userName !== "") {
                greetingHeader.textContent = `Hello, ${userName}`;
            } else {
                greetingHeader.textContent = "Hello";
            }
        });

        // Allow pressing "Enter" key inside the input field to trigger the button
        nameInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                greetBtn.click();
            }
        });

        // 2. Change Box Background Color on Click using DOM
        const boxes = document.querySelectorAll('.box');

        boxes.forEach(box => {
            box.addEventListener('click', () => {
                // Get the color name directly from the box's text content
                const color = box.textContent.trim().toLowerCase();
                box.style.backgroundColor = color;
                box.style.borderColor = color;

                // Adjust text color for readability against darker backgrounds
                if (color === 'yellow') {
                    box.style.color = '#333333';
                } else {
                    box.style.color = '#ffffff';
                }
            });
        });
  