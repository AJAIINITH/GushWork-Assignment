document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide-placeholder');
    const prev = document.querySelector('.prev');
    const next = document.querySelector('.next');
    let current = 0;

    function showSlide(index) {
        slides[current].style.display = 'none';
        slides[current].classList.remove('active');
        current = (index + slides.length) % slides.length;
        slides[current].style.display = 'flex';
        slides[current].classList.add('active');
    }

    prev.addEventListener('click', () => showSlide(current - 1));
    next.addEventListener('click', () => showSlide(current + 1));

    // auto rotate every 5 seconds
    setInterval(() => showSlide(current + 1), 5000);

    // Initialize sticky header and zoom functionality
    initStickyHeader();
    initImageZoom();
});

// Sticky Header Functionality
function initStickyHeader() {
    const stickyHeader = document.getElementById('stickyHeader');
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateStickyHeader() {
        const scrollY = window.scrollY;
        const firstFold = navbar.offsetHeight + 100; // First fold threshold

        if (scrollY > firstFold) {
            // Scrolling down beyond first fold
            if (scrollY > lastScrollY) {
                // Scrolling down - hide header
                stickyHeader.classList.remove('sticky-header--visible');
            } else {
                // Scrolling up - show header
                stickyHeader.classList.add('sticky-header--visible');
            }
        } else {
            // Above first fold - hide header
            stickyHeader.classList.remove('sticky-header--visible');
        }

        lastScrollY = scrollY;
        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            window.requestAnimationFrame(updateStickyHeader);
            ticking = true;
        }
    }

    // Throttled scroll event listener
    window.addEventListener('scroll', requestTick, { passive: true });
}

// Image Zoom Functionality
function initImageZoom() {
    const imageSlider = document.querySelector('.hero__image-slider');
    const thumbnails = document.querySelectorAll('.hero__thumbnail');
    const zoomPreview = document.getElementById('zoomPreview');
    const zoomPreviewImage = document.getElementById('zoomPreviewImage');

    if (!imageSlider || !zoomPreview) return;

    // Main image zoom
    imageSlider.addEventListener('click', function(e) {
        e.preventDefault();
        openZoomPreview('./assets/Fish Magnet.jpg'); // Replace with actual image path
    });

    // Thumbnail zoom
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', function(e) {
            e.preventDefault();
            // In a real implementation, you'd have different images for each thumbnail
            openZoomPreview('./assets/Fish Magnet.jpg'); // Replace with actual thumbnail image path
        });
    });
}

function openZoomPreview(imageSrc) {
    const zoomPreview = document.getElementById('zoomPreview');
    const zoomPreviewImage = document.getElementById('zoomPreviewImage');
    
    zoomPreviewImage.src = imageSrc;
    zoomPreview.classList.add('zoom-preview--active');
    document.body.style.overflow = 'hidden';
}

function closeZoomPreview() {
    const zoomPreview = document.getElementById('zoomPreview');
    zoomPreview.classList.remove('zoom-preview--active');
    document.body.style.overflow = 'auto';
}

// Modal Functions
function openDownloadModal() {
    document.getElementById('downloadModal').classList.add('modal--active');
    document.body.style.overflow = 'hidden';
}

function closeDownloadModal() {
    document.getElementById('downloadModal').classList.remove('modal--active');
    document.body.style.overflow = 'auto';
}

function openQuoteModal() {
    document.getElementById('quoteModal').classList.add('modal--active');
    document.body.style.overflow = 'hidden';
}

function closeQuoteModal() {
    document.getElementById('quoteModal').classList.remove('modal--active');
    document.body.style.overflow = 'auto';
}

function downloadDatasheet() {
    // Simulate download
    const link = document.createElement('a');
    link.href = '#'; // Replace with actual PDF path
    link.download = 'HDPE-Pipes-Technical-Datasheet.pdf';
    link.click();
    closeDownloadModal();
}

function submitQuoteForm(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Here you would normally send the data to your server
    console.log('Quote form submitted:', data);
    
    // Show success message and close modal
    alert('Thank you for your request! We will contact you within 24 hours.');
    closeQuoteModal();
    event.target.reset();
}

// Close modals and zoom when clicking outside
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        closeDownloadModal();
        closeQuoteModal();
    }
    
    if (event.target.classList.contains('zoom-preview')) {
        closeZoomPreview();
    }
});

// Close modals and zoom with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeDownloadModal();
        closeQuoteModal();
        closeZoomPreview();
    }
});