
function setupVideoUpload() {
  
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'video/*';
    fileInput.style.display = 'none';
    fileInput.onchange = handleFileSelect;
    document.body.appendChild(fileInput);

    const uploadBtn = document.createElement('button');
    uploadBtn.textContent = 'Загрузить видео';
    uploadBtn.style.cssText = `
        padding: 10px 15px;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-size: 16px;
        margin: 20px 0;
        display: block;
    `;
    uploadBtn.onclick = () => fileInput.click();
    
   
    const gallery = document.querySelector('.gallery');
    gallery.parentNode.insertBefore(uploadBtn, gallery);
}


function handleFileSelect(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    
    if (!file.type.startsWith('video/')) {
        alert('Пожалуйста, выберите видео файл');
        return;
    }

    
    const videoUrl = URL.createObjectURL(file);
    
  
    const fileName = `user_video_${Date.now()}.mp4`;
    
    
    addVideoToGallery(fileName, file.name, videoUrl);
    
   
    saveVideoFile(file, fileName);
}


function addVideoToGallery(fileName, displayName, videoUrl) {
    const gallery = document.querySelector('.gallery');
    
    
    const existingVideos = gallery.querySelectorAll('.video-item');
    const nextId = existingVideos.length + 1;
    
    const videoItem = document.createElement('div');
    videoItem.className = 'video-item';
    videoItem.innerHTML = `
        <video muted loop>
            <source src="${videoUrl}" type="video/mp4">
        </video>
        <a href="video.html?video=${nextId}">${displayName}</a>
    `;
    
    gallery.appendChild(videoItem);
}


function saveVideoFile(file, fileName) {
 
    const downloadLink = document.createElement('a');
    downloadLink.href = URL.createObjectURL(file);
    downloadLink.download = fileName;
    downloadLink.style.display = 'none';
    document.body.appendChild(downloadLink);
    
 
    alert(`Видео готово к сохранению!\nПожалуйста, сохраните файл в папку проекта вручную.\nИмя файла: ${fileName}`);
    
    
    downloadLink.click();
    
   
    setTimeout(() => {
        document.body.removeChild(downloadLink);
    }, 100);
}


window.addEventListener('load', setupVideoUpload);