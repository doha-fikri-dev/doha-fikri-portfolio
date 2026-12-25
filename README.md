# Doha Fikri, portfolio
## Run locally
Open index.html, or run `npx serve .` in this folder (needs Node.js).
## Contact and CV
Contact links are in index.html. To show the CV button, add the PDF to assets/ and set CV_PATH in js/main.js.
## Previews
assets/*.jpg are cropped captures of local copies of the repositories. To use your own,
replace a file with the same name and update width/height in index.html.
## Add a project
Copy one <article class="project reveal"> block inside <div class="grid"> in index.html and change its text, image and links.
## Deploy with Vercel
1. Push the contents of this folder to a new GitHub repository.
2. On vercel.com: Add New > Project, import it, preset "Other", no build command, Deploy.
