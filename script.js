// DOM Elements
const pages = document.querySelectorAll('.page');
const page1 = document.querySelector('.page-1');
const page2 = document.querySelector('.page-2');
const page3 = document.querySelector('.page-3');
const page3Container = document.getElementById('page-3');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const continueBtn = document.getElementById('continue-btn');
const saveBtn = document.getElementById('save-btn');
const videoBtn = document.getElementById('video-btn');
const rejectionMessage = document.getElementById('rejection-message');
const playVideoBtn = document.getElementById('play-video-btn');
const retakeVideoBtn = document.getElementById('retake-video-btn');

// Upload elements
const uploadBtn1 = document.getElementById('upload-btn-1');
const uploadBtn2 = document.getElementById('upload-btn-2');
const fileInput1 = document.getElementById('file-input-1');
const fileInput2 = document.getElementById('file-input-2');
const uploadPlaceholder1 = document.getElementById('upload-placeholder-1');
const uploadPlaceholder2 = document.getElementById('upload-placeholder-2');
const nameInput1 = document.getElementById('name-input-1');
const nameInput2 = document.getElementById('name-input-2');

// Celebration elements
const celebrationImg1 = document.getElementById('celebration-img-1');
const celebrationImg2 = document.getElementById('celebration-img-2');
const celebrationName1 = document.getElementById('celebration-name-1');
const celebrationName2 = document.getElementById('celebration-name-2');

// Video elements
const recordedVideo = document.getElementById('recorded-video');
const videoDownloadLink = document.getElementById('video-download-link');
const videoContainer = document.getElementById('video-container');

// Animation containers
const petalsContainer = document.getElementById('petals');
const heartsContainer = document.getElementById('hearts');
const fireworksContainer = document.getElementById('fireworks');
const flowersContainer = document.getElementById('flowers');

// Page state
let valentine1Image = null;
let valentine2Image = null;
let valentine1Name = "Valentine 1";
let valentine2Name = "Valentine 2";

// Video recording variables
let mediaRecorder = null;
let recordedChunks = [];
let isRecording = false;
let canvasStream = null;
let animationFrameId = null;
let recordingStartTime = 0;
let recordingDuration = 5000; // 5 seconds in milliseconds

// Voice repetition variables
let voiceRepeatCount = 0;
const maxVoiceRepeats = 4;
let voiceTimeout = null;

// Toast element
let toastElement = null;

// Initialize the experience
document.addEventListener('DOMContentLoaded', function() {
    // Create falling petals for page 1
    createPetals(30);
    
    // Create floating hearts for page 2
    createHearts(20);
    
    // Create toast notification
    createToast();
    
    // Set up event listeners
    setupEventListeners();
    
    // Ensure page 3 is scrollable to the bottom on load
    setTimeout(() => {
        if (page3.classList.contains('active')) {
            page3.scrollTop = 0;
        }
    }, 100);
});

// Create toast notification
function createToast() {
    toastElement = document.createElement('div');
    toastElement.className = 'toast';
    toastElement.innerHTML = '<i class="fas fa-check-circle"></i><span></span>';
    document.body.appendChild(toastElement);
}

// Show toast notification
function showToast(message) {
    if (!toastElement) return;
    
    toastElement.querySelector('span').textContent = message;
    toastElement.classList.add('show');
    
    setTimeout(() => {
        toastElement.classList.remove('show');
    }, 3000);
}

// Set up all event listeners
function setupEventListeners() {
    // Page 1 buttons
    yesBtn.addEventListener('click', goToPage2);
    noBtn.addEventListener('click', showRejectionMessage);
    
    // Upload buttons
    uploadBtn1.addEventListener('click', () => fileInput1.click());
    uploadBtn2.addEventListener('click', () => fileInput2.click());
    
    // File inputs
    fileInput1.addEventListener('change', (e) => handleImageUpload(e, 1));
    fileInput2.addEventListener('change', (e) => handleImageUpload(e, 2));
    
    // Name inputs
    nameInput1.addEventListener('input', updateContinueButton);
    nameInput2.addEventListener('input', updateContinueButton);
    
    // Continue button
    continueBtn.addEventListener('click', goToPage3);
    
    // Save button
    saveBtn.addEventListener('click', saveMomentAsImage);
    
    // Video button
    videoBtn.addEventListener('click', startVideoRecording);
    
    // Video download link
    videoDownloadLink.addEventListener('click', function(e) {
        e.preventDefault();
        if (this.href && this.href !== '#') {
            const link = document.createElement('a');
            link.href = this.href;
            link.download = this.download;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            showToast('Video downloaded successfully!');
        }
    });
    
    // Play video button
    playVideoBtn.addEventListener('click', function() {
        if (recordedVideo.src) {
            recordedVideo.play();
        }
    });
    
    // Retake video button
    retakeVideoBtn.addEventListener('click', function() {
        // Hide current video and show recording button
        recordedVideo.style.display = 'none';
        videoDownloadLink.style.display = 'none';
        playVideoBtn.style.display = 'none';
        retakeVideoBtn.style.display = 'none';
        videoBtn.style.display = 'inline-flex';
    });
}

// Create falling petals animation
function createPetals(count) {
    for (let i = 0; i < count; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Random properties
        const left = Math.random() * 100;
        const size = 15 + Math.random() * 20;
        const delay = Math.random() * 15;
        const duration = 10 + Math.random() * 20;
        const opacity = 0.3 + Math.random() * 0.5;
        
        petal.style.left = `${left}%`;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.opacity = opacity;
        petal.style.animationDelay = `${delay}s`;
        petal.style.animationDuration = `${duration}s`;
        
        petalsContainer.appendChild(petal);
    }
}

// Create floating hearts animation
function createHearts(count) {
    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        
        // Random properties
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = 10 + Math.random() * 20;
        
        heart.style.left = `${left}%`;
        heart.style.animationDelay = `${delay}s`;
        heart.style.animationDuration = `${duration}s`;
        
        heartsContainer.appendChild(heart);
    }
}

// Handle image upload
function handleImageUpload(event, valentineNumber) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const imageUrl = e.target.result;
        
        if (valentineNumber === 1) {
            valentine1Image = imageUrl;
            uploadPlaceholder1.classList.add('active');
            
            // Check if img element exists, if not create it
            let img = uploadPlaceholder1.querySelector('img');
            if (!img) {
                img = document.createElement('img');
                img.alt = "Valentine 1";
                uploadPlaceholder1.appendChild(img);
            }
            img.src = imageUrl;
            
            // Hide the placeholder icon and text
            const icon = uploadPlaceholder1.querySelector('i');
            const text = uploadPlaceholder1.querySelector('p');
            if (icon) icon.style.display = 'none';
            if (text) text.style.display = 'none';
        } else {
            valentine2Image = imageUrl;
            uploadPlaceholder2.classList.add('active');
            
            // Check if img element exists, if not create it
            let img = uploadPlaceholder2.querySelector('img');
            if (!img) {
                img = document.createElement('img');
                img.alt = "Valentine 2";
                uploadPlaceholder2.appendChild(img);
            }
            img.src = imageUrl;
            
            // Hide the placeholder icon and text
            const icon = uploadPlaceholder2.querySelector('i');
            const text = uploadPlaceholder2.querySelector('p');
            if (icon) icon.style.display = 'none';
            if (text) text.style.display = 'none';
        }
        
        updateContinueButton();
    };
    
    reader.readAsDataURL(file);
}

// Update continue button state
function updateContinueButton() {
    valentine1Name = nameInput1.value.trim() || "Valentine 1";
    valentine2Name = nameInput2.value.trim() || "Valentine 2";
    
    // Enable button if at least one field is filled
    if ((valentine1Name !== "Valentine 1" && valentine1Name !== "") || 
        (valentine2Name !== "Valentine 2" && valentine2Name !== "") ||
        valentine1Image || valentine2Image) {
        continueBtn.disabled = false;
    } else {
        continueBtn.disabled = true;
    }
}

// Show rejection message
function showRejectionMessage() {
    rejectionMessage.classList.add('active');
    
    // Fade out the entire experience after 5 seconds
    setTimeout(() => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 2s';
        
        // After fade out, show a final message
        setTimeout(() => {
            document.body.innerHTML = `
                <div style="
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: #000;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    color: #ffccd5;
                    font-size: 24px;
                    text-align: center;
                    padding: 20px;
                ">
                    <div>
                        <h1 style="margin-bottom: 30px; font-size: 36px;">💔</h1>
                        <p>Thank you for experiencing this Valentine's moment.</p>
                        <p style="margin-top: 20px; font-size: 18px; color: #ff8fa3;">Wishing you love and happiness in 2026.</p>
                    </div>
                </div>
            `;
        }, 2000);
    }, 5000);
}

// Speak the names using Web Speech API - REPEAT 4 TIMES
function speakNamesRepeatedly() {
    if (!('speechSynthesis' in window)) {
        console.log('Speech synthesis not supported');
        return;
    }
    
    // Cancel any ongoing speech
    speechSynthesis.cancel();
    
    // Reset repeat count
    voiceRepeatCount = 0;
    
    // Start the first speech
    speakOnce();
}

function speakOnce() {
    if (voiceRepeatCount >= maxVoiceRepeats) {
        return;
    }
    
    // Create the speech utterance
    const speech = new SpeechSynthesisUtterance();
    speech.text = `Celebrating the love between ${valentine1Name} and ${valentine2Name}. May your love shine forever!`;
    speech.volume = 1;
    speech.rate = 0.9;
    speech.pitch = 1.1;
    
    // Try to get a nice voice
    const voices = speechSynthesis.getVoices();
    if (voices.length > 0) {
        // Prefer a female voice for romantic feel
        const femaleVoice = voices.find(voice => 
            voice.name.includes('Female') || 
            voice.name.includes('female') ||
            voice.name.includes('Samantha') ||
            voice.name.includes('Google UK English Female') ||
            voice.name.includes('Microsoft Zira')
        );
        
        if (femaleVoice) {
            speech.voice = femaleVoice;
        } else {
            speech.voice = voices[0];
        }
    }
    
    // Speak the names
    speechSynthesis.speak(speech);
    
    // Increment counter
    voiceRepeatCount++;
    
    // Schedule next speech after this one finishes
    speech.onend = function() {
        if (voiceRepeatCount < maxVoiceRepeats) {
            // Wait 2 seconds before next speech
            voiceTimeout = setTimeout(speakOnce, 2000);
        }
    };
    
    speech.onerror = function() {
        if (voiceRepeatCount < maxVoiceRepeats) {
            // Wait 2 seconds before next speech even if error
            voiceTimeout = setTimeout(speakOnce, 2000);
        }
    };
}

// Stop voice repetition
function stopVoiceRepetition() {
    if (voiceTimeout) {
        clearTimeout(voiceTimeout);
    }
    speechSynthesis.cancel();
    voiceRepeatCount = maxVoiceRepeats;
}

// Transition to page 2
function goToPage2() {
    // Animate out page 1
    page1.style.opacity = '0';
    page1.style.transform = 'translateY(-50px)';
    
    // After a delay, show page 2
    setTimeout(() => {
        page1.classList.remove('active');
        page2.classList.add('active');
        
        // Reset page 1 style for potential future use
        setTimeout(() => {
            page1.style.opacity = '';
            page1.style.transform = '';
            page1.scrollTop = 0;
        }, 1000);
        
        // Scroll to top of page 2
        setTimeout(() => {
            page2.scrollTop = 0;
        }, 100);
    }, 800);
}

// Transition to page 3
function goToPage3() {
    // Update celebration page with uploaded data
    if (valentine1Image) {
        celebrationImg1.querySelector('img').src = valentine1Image;
    } else {
        celebrationImg1.querySelector('img').src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="%23ff4d6d"/><text x="50" y="55" text-anchor="middle" fill="white" font-size="30" font-family="Arial">V1</text></svg>';
    }
    
    if (valentine2Image) {
        celebrationImg2.querySelector('img').src = valentine2Image;
    } else {
        celebrationImg2.querySelector('img').src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="%23ff8fa3"/><text x="50" y="55" text-anchor="middle" fill="white" font-size="30" font-family="Arial">V2</text></svg>';
    }
    
    celebrationName1.textContent = valentine1Name;
    celebrationName2.textContent = valentine2Name;
    
    // Animate out page 2
    page2.style.opacity = '0';
    page2.style.transform = 'translateY(-50px)';
    
    // After a delay, show page 3
    setTimeout(() => {
        page2.classList.remove('active');
        page3.classList.add('active');
        
        // Start CENTER BURST fireworks and RAINING flowers
        createCenterFireworks();
        createRainFlowers(40);
        
        // Speak the names - REPEAT 4 TIMES
        setTimeout(() => {
            speakNamesRepeatedly();
        }, 1000);
        
        // Reset page 2 style and scroll position
        setTimeout(() => {
            page2.style.opacity = '';
            page2.style.transform = '';
            page2.scrollTop = 0;
        }, 1000);
        
        // Scroll to top of page 3
        setTimeout(() => {
            page3.scrollTop = 0;
        }, 100);
    }, 800);
}

// Create CENTER BURST fireworks
function createCenterFireworks() {
    // Create initial bursts
    for (let i = 0; i < 8; i++) {
        setTimeout(() => createCenterBurst(), i * 300);
    }
    
    // Continue fireworks at intervals
    const fireworkInterval = setInterval(() => {
        if (document.querySelector('.page-3.active')) {
            for (let i = 0; i < 3; i++) {
                setTimeout(() => createCenterBurst(), i * 200);
            }
        } else {
            clearInterval(fireworkInterval);
            stopVoiceRepetition();
        }
    }, 3000);
}

// Create a single center burst firework
function createCenterBurst() {
    const burst = document.createElement('div');
    burst.classList.add('firework-burst');
    
    // Random color for the burst
    const colors = ['#ff4d6d', '#ff8fa3', '#ffccd5', '#ffd166', '#c9184a', '#ff006e', '#fb5607', '#ffbe0b', '#3a86ff', '#8338ec'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    // Position at center
    burst.style.left = '50%';
    burst.style.top = '50%';
    burst.style.backgroundColor = color;
    burst.style.boxShadow = `0 0 20px 10px ${color}`;
    
    // Add to container
    fireworksContainer.appendChild(burst);
    
    // Create particles flying out from center
    const particleCount = 16 + Math.floor(Math.random() * 16);
    for (let i = 0; i < particleCount; i++) {
        createCenterParticle(color);
    }
    
    // Remove after animation completes
    setTimeout(() => {
        if (burst.parentNode) {
            burst.parentNode.removeChild(burst);
        }
    }, 1500);
}

// Create particles flying from center
function createCenterParticle(color) {
    const particle = document.createElement('div');
    particle.classList.add('firework-particle');
    
    // Random angle and distance
    const angle = Math.random() * Math.PI * 2;
    const distance = 100 + Math.random() * 150;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;
    
    // Set particle properties
    particle.style.left = '50%';
    particle.style.top = '50%';
    particle.style.backgroundColor = color;
    particle.style.boxShadow = `0 0 8px 3px ${color}`;
    particle.style.setProperty('--transform', `translate(${tx}px, ${ty}px) scale(1.5)`);
    
    // Random size
    const size = 3 + Math.random() * 4;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Random animation duration
    const duration = 0.8 + Math.random() * 0.7;
    particle.style.animationDuration = `${duration}s`;
    
    // Add to container
    fireworksContainer.appendChild(particle);
    
    // Remove after animation completes
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 1000);
}

// Create raining flowers from top to bottom
function createRainFlowers(count) {
    for (let i = 0; i < count; i++) {
        const flower = document.createElement('div');
        flower.classList.add('flower-rain');
        
        // Random properties for raining flowers
        const left = Math.random() * 100;
        const size = 50 + Math.random() * 50;
        const delay = Math.random() * 20;
        const duration = 8 + Math.random() * 12;
        const opacity = 0.6 + Math.random() * 0.4;
        
        flower.style.left = `${left}%`;
        flower.style.width = `${size}px`;
        flower.style.height = `${size}px`;
        flower.style.opacity = opacity;
        flower.style.animationDelay = `${delay}s`;
        flower.style.animationDuration = `${duration}s`;
        flower.style.animationTimingFunction = `cubic-bezier(0.1, 0.7, 0.1, 1)`;
        
        flowersContainer.appendChild(flower);
    }
}

// Save the moment as an image
function saveMomentAsImage() {
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
    saveBtn.disabled = true;
    
    // Hide video elements before capturing
    recordedVideo.style.display = 'none';
    videoDownloadLink.style.display = 'none';
    playVideoBtn.style.display = 'none';
    retakeVideoBtn.style.display = 'none';
    
    // Temporarily hide scrollbar for clean screenshot
    const originalOverflow = page3.style.overflowY;
    page3.style.overflowY = 'hidden';
    
    // Use html2canvas to capture the page
    html2canvas(page3, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
        logging: false,
        allowTaint: true,
        foreignObjectRendering: true,
        scrollY: -window.scrollY
    }).then(canvas => {
        // Restore scrollbar
        page3.style.overflowY = originalOverflow;
        
        // Convert canvas to image URL
        const imageUrl = canvas.toDataURL('image/png', 1.0);
        
        // Create a temporary link to download the image
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `Valentine-2026-${valentine1Name.replace(/[^a-z0-9]/gi, '_')}-and-${valentine2Name.replace(/[^a-z0-9]/gi, '_')}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Reset button state
        saveBtn.innerHTML = '<i class="fas fa-camera"></i> Save as Image 💾';
        saveBtn.disabled = false;
        
        // Show success message
        showToast('Image saved successfully!');
        
    }).catch(error => {
        console.error('Error saving image:', error);
        // Restore scrollbar on error
        page3.style.overflowY = originalOverflow;
        
        saveBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error saving';
        setTimeout(() => {
            saveBtn.innerHTML = '<i class="fas fa-camera"></i> Save as Image 💾';
            saveBtn.disabled = false;
        }, 2000);
        showToast('Error saving image. Please try again.');
    });
}

// Show recording countdown
function showCountdown(seconds) {
    const countdown = document.createElement('div');
    countdown.className = 'video-countdown';
    countdown.id = 'video-countdown';
    countdown.textContent = seconds;
    document.body.appendChild(countdown);
    countdown.style.display = 'block';
    
    let count = seconds;
    const countdownInterval = setInterval(() => {
        count--;
        if (count > 0) {
            countdown.textContent = count;
        } else {
            countdown.textContent = '🎥';
            clearInterval(countdownInterval);
            setTimeout(() => {
                if (countdown.parentNode) {
                    countdown.parentNode.removeChild(countdown);
                }
            }, 1000);
        }
    }, 1000);
}

// Show recording progress bar
function showRecordingProgress() {
    let progressBar = document.getElementById('recording-progress');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.id = 'recording-progress';
        progressBar.className = 'recording-progress';
        document.body.appendChild(progressBar);
    }
    progressBar.classList.add('active');
    
    // Reset width
    progressBar.style.width = '0%';
    
    // Animate progress
    const startTime = Date.now();
    const updateProgress = () => {
        if (!isRecording) {
            progressBar.classList.remove('active');
            return;
        }
        
        const elapsed = Date.now() - startTime;
        const progress = Math.min((elapsed / recordingDuration) * 100, 100);
        progressBar.style.width = `${progress}%`;
        
        if (progress < 100) {
            requestAnimationFrame(updateProgress);
        }
    };
    
    requestAnimationFrame(updateProgress);
}

// Start video recording of ONLY page 3
async function startVideoRecording() {
    if (isRecording) {
        stopVideoRecording();
        return;
    }
    
    try {
        // Show recording indicator
        showRecordingIndicator();
        
        // Show countdown
        showCountdown(3);
        
        // Show progress bar
        showRecordingProgress();
        
        videoBtn.innerHTML = '<i class="fas fa-stop-circle"></i> Recording... ⏹️';
        saveBtn.disabled = true;
        
        // Wait for countdown
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Create canvas for capturing ONLY page 3
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Set canvas dimensions to match page3
        canvas.width = page3.offsetWidth * 1.5; // Medium resolution for better performance
        canvas.height = page3.offsetHeight * 1.5;
        
        // Create a MediaRecorder from canvas stream
        recordedChunks = [];
        
        // Get the canvas stream
        canvasStream = canvas.captureStream(15); // 15 FPS for smaller file
        
        // Try different mime types
        const mimeTypes = [
            'video/webm;codecs=vp9,opus',
            'video/webm;codecs=vp8,opus',
            'video/webm'
        ];
        
        let selectedMimeType = '';
        for (const mimeType of mimeTypes) {
            if (MediaRecorder.isTypeSupported(mimeType)) {
                selectedMimeType = mimeType;
                break;
            }
        }
        
        if (!selectedMimeType) {
            throw new Error('No supported video format found');
        }
        
        const options = {
            mimeType: selectedMimeType,
            videoBitsPerSecond: 1500000 // 1.5 Mbps for good quality
        };
        
        mediaRecorder = new MediaRecorder(canvasStream, options);
        
        mediaRecorder.ondataavailable = (event) => {
            if (event.data && event.data.size > 0) {
                recordedChunks.push(event.data);
            }
        };
        
        mediaRecorder.onstop = () => {
            // Create video blob
            const videoBlob = new Blob(recordedChunks, { type: 'video/webm' });
            const videoUrl = URL.createObjectURL(videoBlob);
            
            // Show the recorded video
            recordedVideo.src = videoUrl;
            recordedVideo.style.display = 'block';
            
            // Create download link
            videoDownloadLink.href = videoUrl;
            videoDownloadLink.download = `Valentine-2026-${valentine1Name.replace(/[^a-z0-9]/gi, '_')}-and-${valentine2Name.replace(/[^a-z0-9]/gi, '_')}.webm`;
            videoDownloadLink.textContent = 'Download Video (.webm)';
            videoDownloadLink.style.display = 'block';
            videoDownloadLink.className = 'btn btn-secondary';
            videoDownloadLink.style.margin = '10px auto';
            videoDownloadLink.style.display = 'inline-block';
            videoDownloadLink.style.padding = '10px 20px';
            
            // Show video controls
            playVideoBtn.style.display = 'inline-flex';
            retakeVideoBtn.style.display = 'inline-flex';
            videoBtn.style.display = 'none';
            
            // Reset button state
            videoBtn.innerHTML = '<i class="fas fa-video"></i> Record Short Video 🎥';
            saveBtn.disabled = false;
            
            // Hide recording indicator
            hideRecordingIndicator();
            
            // Remove progress bar
            const progressBar = document.getElementById('recording-progress');
            if (progressBar) {
                progressBar.classList.remove('active');
            }
            
            // Clean up
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
            
            // Show success toast
            showToast('Video recorded! Click Download Video to save.');
            
            // Scroll to show the video
            setTimeout(() => {
                recordedVideo.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 500);
        };
        
        mediaRecorder.onerror = (event) => {
            console.error('MediaRecorder error:', event);
            showToast('Error recording video. Please try again.');
            resetVideoState();
        };
        
        // Start recording
        recordingStartTime = Date.now();
        mediaRecorder.start(1000); // Collect data every second
        isRecording = true;
        
        // Start capturing frames
        captureFramesForVideo(canvas, ctx);
        
        // Stop recording after duration
        setTimeout(() => {
            if (isRecording) {
                stopVideoRecording();
            }
        }, recordingDuration);
        
    } catch (error) {
        console.error('Error starting video recording:', error);
        showToast('Could not start video recording. Please try again.');
        resetVideoState();
    }
}

// Capture frames for video recording
function captureFramesForVideo(canvas, ctx) {
    if (!isRecording) return;
    
    try {
        // Use html2canvas to capture page3
        html2canvas(page3, {
            backgroundColor: null,
            scale: 1.5,
            useCORS: true,
            logging: false,
            allowTaint: true,
            foreignObjectRendering: true,
            width: canvas.width,
            height: canvas.height,
            scrollY: -window.scrollY
        }).then(canvasFrame => {
            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw the captured frame onto the recording canvas
            ctx.drawImage(canvasFrame, 0, 0, canvas.width, canvas.height);
            
            // Continue capturing if still recording
            if (isRecording) {
                animationFrameId = requestAnimationFrame(() => {
                    captureFramesForVideo(canvas, ctx);
                });
            }
        }).catch(error => {
            console.error('Error capturing frame:', error);
            // Continue anyway
            if (isRecording) {
                animationFrameId = requestAnimationFrame(() => {
                    captureFramesForVideo(canvas, ctx);
                });
            }
        });
    } catch (error) {
        console.error('Error in captureFramesForVideo:', error);
        if (isRecording) {
            animationFrameId = requestAnimationFrame(() => {
                captureFramesForVideo(canvas, ctx);
            });
        }
    }
}

// Stop video recording
function stopVideoRecording() {
    if (mediaRecorder && isRecording) {
        try {
            mediaRecorder.stop();
            isRecording = false;
            
            // Stop the canvas stream
            if (canvasStream) {
                canvasStream.getTracks().forEach(track => track.stop());
            }
            
        } catch (error) {
            console.error('Error stopping recording:', error);
        }
    }
    resetVideoState();
}

// Reset video state
function resetVideoState() {
    isRecording = false;
    
    videoBtn.innerHTML = '<i class="fas fa-video"></i> Record Short Video 🎥';
    saveBtn.disabled = false;
    
    // Hide recording indicator
    hideRecordingIndicator();
    
    // Remove countdown if exists
    const countdown = document.getElementById('video-countdown');
    if (countdown && countdown.parentNode) {
        countdown.parentNode.removeChild(countdown);
    }
    
    // Remove progress bar
    const progressBar = document.getElementById('recording-progress');
    if (progressBar) {
        progressBar.classList.remove('active');
    }
    
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
}

// Show recording indicator
function showRecordingIndicator() {
    // Remove existing indicator if any
    hideRecordingIndicator();
    
    const indicator = document.createElement('div');
    indicator.className = 'recording-indicator';
    indicator.innerHTML = `
        <div class="recording-dot"></div>
        <span>Recording Page 3... (5s)</span>
    `;
    indicator.id = 'recording-indicator';
    document.body.appendChild(indicator);
}

// Hide recording indicator
function hideRecordingIndicator() {
    const indicator = document.getElementById('recording-indicator');
    if (indicator) {
        indicator.remove();
    }
}