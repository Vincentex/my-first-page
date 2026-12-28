// Fetch and display content from Data.txt
document.addEventListener("DOMContentLoaded", function() {
    const fileContentDiv = document.getElementById('fileContent');

    // Fetch the Data.txt file
    fetch('Data.txt')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.text(); // Read the response as text
        })
        .then(data => {
            // Insert the text into the div
            fileContentDiv.textContent = data;
        })
        .catch(error => {
            console.error('There has been a problem with your fetch operation:', error);
            fileContentDiv.textContent = 'Error loading the file.';
        });
});