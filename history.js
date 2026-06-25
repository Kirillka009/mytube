
function getHistory() {
    const history = localStorage.getItem('watchHistory');
    return history ? JSON.parse(history) : [];
}


function clearHistory() {
    localStorage.removeItem('watchHistory');
    renderHistory();
}


function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
        return 'Сегодня';
    } else if (diffDays === 1) {
        return 'Вчера';
    } else if (diffDays < 7) {
        return 'Последние 7 дней';
    } else if (diffDays < 30) {
        return 'Последние 30 дней';
    } else {
        return date.toLocaleDateString('ru-RU');
    }
}


function renderHistory() {
    const historyList = document.getElementById('historyList');
    const history = getHistory();
    
    if (history.length === 0) {
        historyList.innerHTML = '<p style="text-align: center; color: #666;">История просмотров пуста</p>';
        return;
    }
    
   
    const groupedHistory = {
        'Сегодня': [],
        'Вчера': [],
        'Последние 7 дней': [],
        'Последние 30 дней': [],
        'Другие': []
    };
    
    const now = new Date();
    
    history.forEach(item => {
        const itemDate = new Date(item.time);
        const diffTime = Math.abs(now - itemDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) {
            groupedHistory['Сегодня'].push(item);
        } else if (diffDays === 1) {
            groupedHistory['Вчера'].push(item);
        } else if (diffDays < 7) {
            groupedHistory['Последние 7 дней'].push(item);
        } else if (diffDays < 30) {
            groupedHistory['Последние 30 дней'].push(item);
        } else {
            groupedHistory['Другие'].push(item);
        }
    });
    
    
    let html = '';
    
    for (const [category, items] of Object.entries(groupedHistory)) {
        if (items.length > 0) {
            html += `<h3 style="color: #333; margin: 20px 0 10px 0;">${category} (${items.length})</h3>`;
            
            items.forEach(item => {
            
                const thumbImage = item.thumb || 'Обои Фоны.jpg';
                
                html += `
                    <div class="history-item" onclick="playVideo('${item.src}', '${item.title}', '${thumbImage}')">
                        <img src="${thumbImage}" alt="${item.title}">
                        <div class="history-item-info">
                            <h4>${item.title}</h4>
                            <p>Просмотрено: ${formatDate(item.time)}</p>
                        </div>
                    </div>
                `;
            });
        }
    }
    
    historyList.innerHTML = html;
}


function playVideo(src, title, thumb) {
    
    addToHistory({src, title, thumb});
    
    
    window.location.href = `video.html?video=${encodeURIComponent(src)}`;
}


function addToHistory(video) {
    
    let history = getHistory();
    
   
    history = history.filter(item => item.src !== video.src);
    
    
    history.unshift({
        src: video.src,
        title: video.title,
        thumb: video.thumb || 'Обои Фоны.jpg',
        time: new Date().toISOString()
    });
    
    
    if (history.length > 10) {
        history = history.slice(0, 10);
    }
    
  
    localStorage.setItem('watchHistory', JSON.stringify(history));
}


document.addEventListener('DOMContentLoaded', function() {
    renderHistory();
});
