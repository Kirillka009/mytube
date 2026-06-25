let uploadedVideos = [];

window.addEventListener('load', function() {
    loadSavedVideos();
});

function playVideo(videoUrl, isLocal = true) {
    const player = document.getElementById('videoPlayer');
    const localVideo = document.getElementById('localVideo');
    const youtubeFrame = document.getElementById('videoFrame');
    
    if (isLocal) {
        localVideo.src = videoUrl;
        localVideo.style.display = 'block';
        youtubeFrame.style.display = 'none';
    } else {
        youtubeFrame.src = videoUrl;
        youtubeFrame.style.display = 'block';
        localVideo.style.display = 'none';
    }
    
    player.style.display = 'block';
}

function closeVideo() {
    const player = document.getElementById('videoPlayer');
    const localVideo = document.getElementById('localVideo');
    const youtubeFrame = document.getElementById('videoFrame');
    
    localVideo.src = '';
    youtubeFrame.src = '';
    youtubeFrame.style.display = 'none';
    localVideo.style.display = 'block';
    player.style.display = 'none';
}

function handleFile(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const videoUrl = e.target.result;
            
            // Создаем миниатюру из первого кадра видео
            const video = document.createElement('video');
            video.preload = 'metadata';
            
            video.onloadedmetadata = function() {
                video.currentTime = 0.1; // Переход к первому кадру
            };
            
            video.onseeked = function() {
                const canvas = document.createElement('canvas');
                canvas.width = 320;
                canvas.height = 180;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                
                // Сохраняем информацию о видео
                const videoData = {
                    name: file.name,
                    url: videoUrl,
                    thumbnail: canvas.toDataURL(),
                    timestamp: new Date().getTime()
                };
                
                // Добавляем в массив и сохраняем
                uploadedVideos.unshift(videoData);
                saveVideosToStorage();
                
                // Создаем карточку видео
                createVideoCard(videoData);
            };
            
            video.src = videoUrl;
        };
        
        reader.readAsDataURL(file);
    }
}

function createVideoCard(videoData) {
    const container = document.getElementById('videoContainer');
    
    const card = document.createElement('div');
    card.className = 'video-card';
    card.dataset.filename = videoData.name;
    card.onclick = function() { playVideo(videoData.url, true); };
    
    card.innerHTML = `
        <img src="${videoData.thumbnail}" alt="Видео превью">
        <h3>${videoData.name}</h3>
        <p>Автор: Вы</p>
    `;
    
    const youtubeCard = container.querySelector('.video-card[onclick*="youtube"]');
    if (youtubeCard) {
        container.insertBefore(card, youtubeCard);
    } else {
        container.appendChild(card);
    }
}

function saveVideosToStorage() {
    try {
        localStorage.setItem('uploadedVideos', JSON.stringify(uploadedVideos));
    } catch (e) {
        console.error('Не удалось сохранить видео:', e);
    }
}

function loadSavedVideos() {
    try {
        const saved = localStorage.getItem('uploadedVideos');
        if (saved) {
            uploadedVideos = JSON.parse(saved);
            
            uploadedVideos.forEach(videoData => {
                createVideoCard(videoData);
            });
        }
    } catch (e) {
        console.error('Не удалось загрузить сохраненные видео:', e);
    }
}

document.getElementById('videoPlayer').addEventListener('click', function(e) {
    if (e.target === this) {
        closeVideo();
    }
});

window.addEventListener('load', function() {

    checkExistingVideos();
});

function checkExistingVideos() {

    const existingVideos = [
        {name: 'duckvo96_2026-03-22-21-42-19_1774204939743.mp4', thumbnail: 'Screenshot_20260331_143119.jpg'},
        {name: 'minc_yy_2026-03-30-19-41-11_1774888871004.mp4', thumbnail: 'Обои Фоны.jpg'},
        {name: 'ya_lukina_2026-03-30-22-10-08_1774897808810.mp4', thumbnail: 'Screenshot_20260330_215602.jpg'}
    ];
    
    existingVideos.forEach(video => {
  
        if (!uploadedVideos.some(v => v.name === video.name)) {
            const videoData = {
                name: video.name,
                url: video.name, 
                thumbnail: video.thumbnail,
                timestamp: new Date().getTime()
            };
            
            uploadedVideos.unshift(videoData);
            createVideoCard(videoData);
        }
    });
    
    saveVideosToStorage();
}