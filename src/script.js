// Theme toggle functionality
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
    themeToggle.textContent = '☀️';
} else {
    themeToggle.textContent = '🌙';
}

// Enhanced search functionality with real-time suggestions
const searchInput = document.getElementById('search-input');
const searchSuggestions = document.createElement('div');
searchSuggestions.id = 'search-suggestions';
searchSuggestions.style.display = 'none';
searchSuggestions.style.position = 'absolute';
searchSuggestions.style.top = '100%';
searchSuggestions.style.left = '0';
searchSuggestions.style.right = '0';
searchSuggestions.style.background = 'var(--bg-color)';
searchSuggestions.style.border = '1px solid var(--border-color)';
searchSuggestions.style.borderRadius = '8px';
searchSuggestions.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
searchSuggestions.style.maxHeight = '300px';
searchSuggestions.style.overflowY = 'auto';
searchSuggestions.style.zIndex = '1000';

const searchBar = document.getElementById('search-bar');
searchBar.style.position = 'relative';
searchBar.appendChild(searchSuggestions);

let allCardTitles = [];
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    const title = card.querySelector('h3')?.textContent || '';
    if (title) allCardTitles.push(title);
});

searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase().trim();
    const suggestions = allCardTitles.filter(title =>
        title.toLowerCase().startsWith(query)
    ).slice(0, 10); // Limit to 10 suggestions

    if (query && suggestions.length > 0) {
        searchSuggestions.innerHTML = suggestions.map(suggestion =>
            `<div class="suggestion-item" style="padding: 12px; cursor: pointer; border-bottom: 1px solid var(--border-color);">${suggestion}</div>`
        ).join('');
        searchSuggestions.style.display = 'block';
    } else {
        searchSuggestions.style.display = 'none';
    }

    // Filter cards in real-time
    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(query) || query === '') {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

searchInput.addEventListener('focus', function() {
    if (this.value.trim()) {
        searchSuggestions.style.display = 'block';
    }
});

searchInput.addEventListener('blur', function() {
    setTimeout(() => searchSuggestions.style.display = 'none', 200);
});

searchSuggestions.addEventListener('click', function(e) {
    if (e.target.classList.contains('suggestion-item')) {
        searchInput.value = e.target.textContent;
        searchSuggestions.style.display = 'none';
        // Trigger search
        const event = new Event('input');
        searchInput.dispatchEvent(event);
    }
});

// Search button functionality (optional, since we have real-time search)
document.getElementById('search-btn')?.addEventListener('click', function() {
    const query = searchInput.value.toLowerCase();
    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(query) || query === '') {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// Bookmark functionality using localStorage
function loadBookmarks() {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
    const list = document.getElementById('bookmark-list');
    if (list) {
        list.innerHTML = '';
        bookmarks.forEach(bookmark => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = bookmark.url;
            a.textContent = bookmark.title;
            li.appendChild(a);
            list.appendChild(li);
        });
    }
}

document.addEventListener('click', function(e) {
    if (e.target.classList.contains('bookmark-btn')) {
        const title = e.target.getAttribute('data-title');
        const url = e.target.getAttribute('data-url');
        const bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
        const exists = bookmarks.some(b => b.url === url);
        if (!exists) {
            bookmarks.push({ title, url });
            localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
            alert('Bookmarked!');
            loadBookmarks(); // Refresh bookmarks list
        } else {
            alert('Already bookmarked!');
        }
    }
});

// Load bookmarks on bookmarks page
loadBookmarks();

// Upload form functionality
document.getElementById('upload-form')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const title = document.getElementById('content-title').value;
    const category = document.getElementById('content-category').value;
    const file = document.getElementById('content-file').files[0];
    const notes = document.getElementById('content-notes').value;
    const statusDiv = document.getElementById('upload-status');

    if (!file) {
        statusDiv.innerHTML = '<p style="color: red;">Please select a file to upload.</p>';
        return;
    }

    // Check if online
    if (!navigator.onLine) {
        statusDiv.innerHTML = '<p style="color: red;">You must be online to upload content.</p>';
        return;
    }

    // Simulate upload (in a real app, this would send to a server)
    statusDiv.innerHTML = '<p style="color: blue;">Uploading...</p>';

    setTimeout(() => {
        // Store uploaded content in localStorage (simulating server storage)
        const uploadedContent = JSON.parse(localStorage.getItem('uploadedContent')) || [];
        const contentItem = {
            id: Date.now(),
            title,
            category,
            fileName: file.name,
            fileSize: file.size,
            notes,
            uploadDate: new Date().toISOString()
        };
        uploadedContent.push(contentItem);
        localStorage.setItem('uploadedContent', JSON.stringify(uploadedContent));

        statusDiv.innerHTML = '<p style="color: green;">Content uploaded successfully! It will be available in the corresponding category.</p>';

        // Reset form
        e.target.reset();

        // Update the home page with new content (simulate)
        updateHomePageWithUploadedContent(contentItem);
    }, 2000);
});

function updateHomePageWithUploadedContent(contentItem) {
    // This would normally update the server, but for demo purposes, we'll just log it
    console.log('New content uploaded:', contentItem);
    // In a real app, you'd refresh the home page or update the DOM
}

// Video upload functionality
document.getElementById('upload-video-form')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const title = document.getElementById('video-title').value;
    const file = document.getElementById('video-file').files[0];
    const notes = document.getElementById('video-notes').value;
    const statusDiv = document.getElementById('upload-video-status');

    if (!file) {
        statusDiv.innerHTML = '<p style="color: red;">Please select a video file to upload.</p>';
        return;
    }

    // Check if online
    if (!navigator.onLine) {
        statusDiv.innerHTML = '<p style="color: red;">You must be online to upload videos.</p>';
        return;
    }

    // Check file type
    if (!file.type.startsWith('video/')) {
        statusDiv.innerHTML = '<p style="color: red;">Please select a valid video file.</p>';
        return;
    }

    // Show upload progress
    statusDiv.innerHTML = '<p style="color: blue;">Uploading video...</p>';

    // Create blob URL for the uploaded file
    const videoUrl = URL.createObjectURL(file);

    setTimeout(() => {
        // Store uploaded video metadata in localStorage
        const uploadedVideos = JSON.parse(localStorage.getItem('uploadedVideos')) || [];
        const titleMap = {
            'intro-programming': 'Introduction to Programming',
            'basic-algebra': 'Basic Algebra Concepts',
            'history-internet': 'History of the Internet',
            'quantum-physics': 'Quantum Physics Explained',
            'web-dev-basics': 'Web Development Basics',
            'ecology-environment': 'Ecology and Environment'
        };

        const videoItem = {
            id: Date.now(),
            title: titleMap[title] || title,
            fileName: file.name,
            fileSize: file.size,
            videoUrl: videoUrl,
            notes,
            uploadDate: new Date().toISOString()
        };
        uploadedVideos.push(videoItem);
        localStorage.setItem('uploadedVideos', JSON.stringify(uploadedVideos));

        statusDiv.innerHTML = '<p style="color: green;">Video uploaded successfully! It will be available in the videos section.</p>';

        // Reset form
        e.target.reset();

        // Update video display with the uploaded video
        updateVideoDisplay(videoItem);
    }, 2000);
});

function updateVideoDisplay(videoItem) {
    // Find the corresponding video element and update its source
    const videoItems = document.querySelectorAll('.video-item');
    videoItems.forEach(item => {
        const titleElement = item.querySelector('h3');
        if (titleElement && titleElement.textContent === videoItem.title) {
            const videoElement = item.querySelector('video');
            const sourceElement = videoElement.querySelector('source');
            const downloadLink = item.querySelector('a');

            // Update video source
            sourceElement.src = videoItem.videoUrl;
            videoElement.load(); // Reload the video element

            // Update download link (for blob URLs, download might not work, but we keep it for consistency)
            downloadLink.href = videoItem.videoUrl;
            downloadLink.download = videoItem.fileName;

            // Add a small indicator that this video has been uploaded
            const indicator = document.createElement('span');
            indicator.textContent = ' (Uploaded)';
            indicator.style.color = 'green';
            indicator.style.fontSize = '0.8em';
            titleElement.appendChild(indicator);
        }
    });
}

// Load previously uploaded videos on page load
document.addEventListener('DOMContentLoaded', function() {
    const uploadedVideos = JSON.parse(localStorage.getItem('uploadedVideos')) || [];
    uploadedVideos.forEach(videoItem => {
        updateVideoDisplay(videoItem);
    });
});


