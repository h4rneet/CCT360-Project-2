CCT 360 Project 2 - Harneet B

Theme selected: Option C - Catalogue/Gallery

- Starter files and file organization used from lab7/8 materials. 

- All images used in the project are my own.

- I used an AI tool (ChatGPT) for help with debugging a JavaScript problem. My Dark Mode button would only work on index.html, not detail.html or contact.html. It helped me understand why this occured, and I added 'if (projectList)' in the JS, so that the gallery code only runs on pages that have a project list, which is the home page. For the other pages, this code helps the JS skip the gallery code and go to the dark mode code directly. I applied this same logic to fix the issue of my cards gallery completely disappearing when I added the 'show/hide note' toggle, so I placed the variables 'note' and 'noteBtn' inside an if statement. These variables only exist in contact.html, so the other pages will skip this section and go to the gallery code directly. 