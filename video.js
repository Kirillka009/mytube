
const videoPlayer = document.getElementById('videoPlayer');
const likeBtn = document.getElementById('likeBtn');
const dislikeBtn = document.getElementById('dislikeBtn');
const shareBtn = document.getElementById('shareBtn');
const commentInput = document.getElementById('commentInput');
const addCommentBtn = document.getElementById('addCommentBtn');
const commentsList = document.getElementById('commentsList');
const videoTitle = document.getElementById('videoTitle');

const videos = [
    { id: 1, src: 'duckvo96_2026-03-22-21-42-19_1774204939743.mp4', title: 'иероглифы' },
    { id: 2, src: 'minc_yy_2026-03-30-19-41-11_1774888871004.mp4', title: 'Евро' },
    { id: 3, src: 'ya_lukina_2026-03-30-22-10-08_1774897808810.mp4', title: 'До слабоды доеду' },
    { id: 4, src: 'oooRHJjA9knE30uvnBQzw7efUJgB8QbKD1EKPG.mp4', title: 'натали' },
    { id: 5, src: 'Мужское Женское.mp4', title: 'Мужское Женское' },
    { id: 6, src: 'тт.mp4', title: 'ТТ' },
    { id: 7, src: '6cdaed49621360e83f06ff4bdcaca50d (1).mp4', title: 'видос' },
    { id: 8, src: 'camax.creative_2026-06-25-17-57-16_1782399436467.mp4', title: 'дастер' },
    { id: 9, src: 'gooldwinng_2026-06-18-00-20-36_1781731236735.mp4', title: 'Время и стекло' },
    { id: 10, src: 'patrick_star4847_2026-06-23-00-58-38_1782165518514.mp4', title: 'эй толстый' }
];

let currentVideoId = 'video_1';

function addToHistory(video) {
    let history = JSON.parse(localStorage.getItem('watchHistory')) || [];

    history = history.filter(h => h.src !== video.src);

    history.unshift({ src: video.src, title: video.title, time: Date.now() });

    if (history.length > 10) {
        history = history.slice(0, 10);
    }
    localStorage.setItem('watchHistory', JSON.stringify(history));
}

function getHistory() {
    return JSON.parse(localStorage.getItem('watchHistory')) || [];
}

function renderHistory() {
    const sidebar = document.querySelector('.sidebar');
    let historyContainer = document.getElementById('historySection');
    
    if (!historyContainer) {
        historyContainer = document.createElement('div');
        historyContainer.id = 'historySection';
        historyContainer.className = 'history-section';
        
        const title = document.createElement('h3');
        title.textContent = 'История просмотра';
        historyContainer.appendChild(title);
        
        const historyList = document.createElement('div');
        historyList.id = 'historyList';
        historyList.className = 'history-list';
        historyContainer.appendChild(historyList);
        
        sidebar.appendChild(historyContainer);
    }
    
    const historyList = document.getElementById('historyList');
    const history = getHistory();
    
    historyList.innerHTML = '';
    
    if (history.length === 0) {
        historyList.innerHTML = '<p style="color: #666; font-size: 12px;">История пуста</p>';
        return;
    }
    
    history.forEach(item => {
        const div = document.createElement('div');
        div.className = 'video-item';
        div.onclick = () => playVideo(item.src, item.title);
        div.innerHTML = `
            <img src="Обои Фоны.jpg" alt="Миниатюра">
            <div class="video-item-info">
                <h4>${item.title}</h4>
                <p style="font-size: 10px; color: #999;">Просмотрено</p>
            </div>
        `;
        historyList.appendChild(div);
    });
}

function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        video: params.get('video')
    };
}

function getCommentKey() {
    return `comments_${currentVideoId}`;
}

function loadState() {
    const state = JSON.parse(localStorage.getItem(currentVideoId)) || {};
    if (state.liked) {
        likeBtn.classList.add('active');
    } else if (state.disliked) {
        dislikeBtn.classList.add('active');
    }
}

function saveState(liked) {
    const state = { liked: false, disliked: false };
    if (liked) {
        state.liked = true;
    } else {
        state.disliked = true;
    }
    localStorage.setItem(currentVideoId, JSON.stringify(state));
}

likeBtn.addEventListener('click', () => {
    dislikeBtn.classList.remove('active');
    if (likeBtn.classList.contains('active')) {
        likeBtn.classList.remove('active');
        saveState(false);
    } else {
        likeBtn.classList.add('active');
        saveState(true);
    }
});

dislikeBtn.addEventListener('click', () => {
    likeBtn.classList.remove('active');
    if (dislikeBtn.classList.contains('active')) {
        dislikeBtn.classList.remove('active');
        saveState(false);
    } else {
        dislikeBtn.classList.add('active');
        saveState(false);
    }
});

shareBtn.addEventListener('click', () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        const originalText = shareBtn.textContent;
        shareBtn.textContent = '✅ Ссылка скопирована!';
        setTimeout(() => {
            shareBtn.textContent = originalText;
        }, 2000);
    }).catch(() => {
        alert('Не удалось скопировать ссылку. Попробуйте вручную: ' + url);
    });
});


function loadComments() {
    const comments = JSON.parse(localStorage.getItem(getCommentKey())) || [];
    commentsList.innerHTML = '';
    comments.forEach(comment => {
        const div = document.createElement('div');
        div.classList.add('comment');
        div.textContent = comment;
        commentsList.appendChild(div);
    });
}

addCommentBtn.addEventListener('click', () => {
    const text = commentInput.value.trim();
    if (text) {
        const comments = JSON.parse(localStorage.getItem(getCommentKey())) || [];
        comments.push(text);
        localStorage.setItem(getCommentKey(), JSON.stringify(comments));
        commentInput.value = '';
        loadComments();
    }
});

function playVideo(src, title) {
    videoPlayer.src = src;
    videoPlayer.load();
    videoPlayer.play();
    
    const video = videos.find(v => v.src === src);
    if (video) {
        currentVideoId = `video_${video.id}`;
        videoTitle.textContent = title;
        addToHistory(video);
    }
    
    loadState();
    loadComments();
    renderHistory();
}

window.playVideo = playVideo;


window.addEventListener('load', () => {
    const params = getUrlParams();
    const videoIndex = parseInt(params.video) - 1;
    
    if (videoIndex >= 0 && videoIndex < videos.length) {
        const video = videos[videoIndex];
        playVideo(video.src, video.title);
    } else {
        playVideo(videos[0].src, videos[0].title);
    }
    renderHistory();
});
