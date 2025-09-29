// Get references to the button and UI elements
const shareBtn = document.getElementById('share-btn');
const shareLinkContainer = document.getElementById('share-link-container');
const shareLink = document.getElementById('share-link');

// Add click event listener to the Share button
shareBtn.addEventListener('click', async function() {
    // Get the current code and selected language from the editor
    const snippetContent = editor.getValue();
    const selectedLanguage = languageSelect.value;

    // Prepare the data to send to Codefile.io
    const payload = {
        code: snippetContent,
        language: selectedLanguage // Codefile.io supports 120+ languages :cite[1]
    };

    try {
        // Show a temporary message to the user
        shareBtn.textContent = 'Sharing...';
        
        // Send a POST request to the Codefile.io API endpoint
        // Note: You may need to check Codefile.io's documentation for the exact API endpoint
        const response = await fetch('https://codefile.io/api/files', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });

        // Check if the request was successful
        if (!response.ok) {
            throw new Error('Failed to create shareable link');
        }

        // Parse the JSON response to get the URL
        const data = await response.json();
        
        // Display the shareable link to the user
        shareLink.href = data.url;
        shareLink.textContent = data.url;
        shareLinkContainer.style.display = 'block';

    } catch (error) {
        // Handle any errors that occurred during the API call
        console.error('Error sharing code:', error);
        alert('Sorry, there was a problem sharing your code. Please try again.');
    } finally {
        // Reset the button text regardless of success or failure
        shareBtn.textContent = 'Share Snippet';
    }
});

//Ready to use code Function For implementing CodeFile API

 // ... inside the click event listener ...
// Construct a URL to open Codefile.io in a new tab with the code as a URL parameter
const encodedCode = encodeURIComponent(snippetContent);
const codefileUrl = `https://codefile.io/new?code=${encodedCode}&language=${selectedLanguage}`;

// Open Codefile.io in a new tab
window.open(codefileUrl, '_blank');
// Inform the user to copy the URL from the new tab
alert("A new tab has opened with your code on Codefile.io. Please copy the URL from your browser's address bar to share it.");



