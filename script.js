// Initialize the CodeMirror editor
const editor = CodeMirror.fromTextArea(document.getElementById('code-editor'), {
    mode: 'javascript', // Default mode
    theme: 'monokai',
    lineNumbers: true,
    lineWrapping: true // Good for mobile
});

// Get references to the controls
const languageSelect = document.getElementById('language-select');
const shareBtn = document.getElementById('share-btn');
const shareLinkContainer = document.getElementById('share-link-container');
const shareLink = document.getElementById('share-link');

// Change the editor's mode (syntax highlighting) based on user selection
languageSelect.addEventListener('change', function() {
    const selectedMode = this.value;
    editor.setOption('mode', selectedMode);
});

// Placeholder for the share functionality
shareBtn.addEventListener('click', function() {
    // For now, we'll just show a placeholder link.
    // In a real application, this would talk to a backend service.
    const snippetContent = editor.getValue();
    const selectedLanguage = languageSelect.value;
    
    // In a real scenario, you would send this data to a server and get a unique ID back.
    // This is a front-end simulation.
    const mockUniqueId = 'snippet_' + Math.random().toString(36).substr(2, 9);
    
    // Create a (non-functional) shareable link
    const mockShareLink = `${window.location.origin}${window.location.pathname}?snippet=${mockUniqueId}`;
    shareLink.href = mockShareLink;
    shareLink.textContent = mockShareLink;
    shareLinkContainer.style.display = 'block';
    
    alert('this would generate a real, shareable link Below.the Share button is functional in the UI but needs a backend or CodeFile.io api service to store the snippets.');
});