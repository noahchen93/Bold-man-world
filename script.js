document.addEventListener('DOMContentLoaded', function() {
    // Initialize Lucide icons
    lucide.createIcons();
    
    // Mobile menu functionality
    const menuButton = document.getElementById('menu-button');
    const closeButton = document.getElementById('close-menu');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    menuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = '';
    });
    
    // Filter buttons functionality
    const typeButtons = document.querySelectorAll('.baldness-type-btn');
    let currentFilter = 'all';
    
    typeButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            typeButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            // Update filter and trigger search
            currentFilter = button.getAttribute('data-type');
            searchImages();
        });
    });
    
    // Search input functionality
    const searchInput = document.getElementById('search-input');
    let searchTimeout;
    
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(searchImages, 300);
    });
    
    // Image gallery functionality
    const imageGrid = document.getElementById('image-grid');
    const totalResults = document.getElementById('total-results');
    const loadingElement = document.getElementById('loading');
    const noResultsElement = document.getElementById('no-results');
    
    // Data for baldness images from Unsplash
    const baldImages = [
        {
            id: 1,
            url: 'https://images.unsplash.com/photo-1602402161932-22ac9261943c',
            alt: '自信的全秃男士',
            author: 'Alex Morgan',
            location: '德国',
            type: ['全秃', 'o型'],
            height: 320
        },
        {
            id: 2,
            url: 'https://images.unsplash.com/photo-1612896488082-7271dc0ed30c',
            alt: 'M型秃头商务男士',
            author: 'John Smith',
            location: '美国',
            type: ['m型', '地中海'],
            height: 400
        },
        {
            id: 3,
            url: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d',
            alt: '全秃眼镜男士肖像',
            author: 'David Johnson',
            location: '英国',
            type: ['全秃', 'o型'],
            height: 250
        },
        {
            id: 4,
            url: 'https://images.unsplash.com/photo-1584043720379-b56cd9199c94',
            alt: '成熟O型秃头男士',
            author: 'Michael Brown',
            location: '法国',
            type: ['o型', '地中海'],
            height: 340
        },
        {
            id: 5,
            url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7',
            alt: 'M型秃头专业人士',
            author: 'Richard Williams',
            location: '加拿大',
            type: ['m型'],
            height: 280
        },
        {
            id: 6,
            url: 'https://images.unsplash.com/photo-1624561200757-3a5845464883',
            alt: '微笑的全秃男士',
            author: 'Thomas Wilson',
            location: '澳大利亚',
            type: ['全秃'],
            height: 360
        },
        {
            id: 7,
            url: 'https://images.unsplash.com/photo-1608681299174-439128010956',
            alt: '圆形秃男士肖像',
            author: 'James Taylor',
            location: '西班牙',
            type: ['圆形秃'],
            height: 300
        },
        {
            id: 8,
            url: 'https://images.unsplash.com/photo-1595152452543-e5fc28ebc2b8',
            alt: 'U型秃头男士',
            author: 'Robert Miller',
            location: '意大利',
            type: ['u型', '地中海'],
            height: 380
        },
        {
            id: 9,
            url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a',
            alt: '专业全秃商务人士',
            author: 'William Davis',
            location: '瑞士',
            type: ['全秃', 'o型'],
            height: 290
        },
        {
            id: 10,
            url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
            alt: '年轻M型秃头男士',
            author: 'Christopher Garcia',
            location: '巴西',
            type: ['m型'],
            height: 320
        },
        {
            id: 11,
            url: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6',
            alt: 'O型秃头男士',
            author: 'Daniel Rodriguez',
            location: '阿根廷',
            type: ['o型'],
            height: 270
        },
        {
            id: 12,
            url: 'https://images.unsplash.com/photo-1618077360395-f3068be8e001',
            alt: '全秃头男士侧面肖像',
            author: 'Paul Martinez',
            location: '墨西哥',
            type: ['全秃'],
            height: 350
        },
        {
            id: 13,
            url: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f',
            alt: 'O型地中海秃头男士',
            author: 'Mark Hernandez',
            location: '日本',
            type: ['o型', '地中海'],
            height: 310
        },
        {
            id: 14,
            url: 'https://images.unsplash.com/photo-1521119989659-a83eee488004',
            alt: 'U型秃头男士照片',
            author: 'George Lopez',
            location: '韩国',
            type: ['u型'],
            height: 330
        },
        {
            id: 15,
            url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
            alt: '圆形秃头男士肖像',
            author: 'Kenneth Lee',
            location: '中国',
            type: ['圆形秃'],
            height: 290
        },
        {
            id: 16,
            url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
            alt: 'M型秃头年轻男士',
            author: 'Steven Walker',
            location: '俄罗斯',
            type: ['m型'],
            height: 340
        },
        {
            id: 17,
            url: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5',
            alt: '全秃商务男士',
            author: 'Edward Hall',
            location: '印度',
            type: ['全秃', 'o型'],
            height: 300
        },
        {
            id: 18,
            url: 'https://images.unsplash.com/photo-1531727991582-cfd25ce79613',
            alt: '地中海秃头男士',
            author: 'Joseph Allen',
            location: '土耳其',
            type: ['地中海', 'm型'],
            height: 280
        },
        {
            id: 19,
            url: 'https://images.unsplash.com/photo-1589279715734-6631a314dfa2',
            alt: '欧洲O型秃头',
            author: 'Peter Schmidt',
            location: '荷兰',
            type: ['o型'],
            height: 320
        },
        {
            id: 20,
            url: 'https://images.unsplash.com/photo-1579983926774-399a9cb765c3',
            alt: '全秃型商务精英',
            author: 'Timothy Brooks',
            location: '新加坡',
            type: ['全秃'],
            height: 380
        },
        {
            id: 21,
            url: 'https://images.unsplash.com/photo-1579798795533-caef937ece1f',
            alt: '地中海型成熟男士',
            author: 'Frank Watson',
            location: '瑞典',
            type: ['地中海'],
            height: 340
        }
    ];

    // Search and filter function
    function searchImages() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        loadingElement.classList.remove('hidden');
        noResultsElement.classList.add('hidden');
        
        // Simulate API call delay
        setTimeout(() => {
            let filteredImages = baldImages;
            
            // Apply type filter if not 'all'
            if (currentFilter !== 'all') {
                filteredImages = filteredImages.filter(image => 
                    image.type.some(type => type.toLowerCase() === currentFilter.toLowerCase())
                );
            }
            
            // Apply search term filter
            if (searchTerm) {
                filteredImages = filteredImages.filter(image => 
                    image.type.some(type => type.toLowerCase().includes(searchTerm)) ||
                    image.author.toLowerCase().includes(searchTerm) ||
                    image.location.toLowerCase().includes(searchTerm) ||
                    image.alt.toLowerCase().includes(searchTerm)
                );
            }
            
            // Update total results count
            totalResults.textContent = `显示 ${filteredImages.length} 个结果`;
            
            // Show no results message if needed
            if (filteredImages.length === 0) {
                imageGrid.innerHTML = '';
                noResultsElement.classList.remove('hidden');
            } else {
                noResultsElement.classList.add('hidden');
                renderImages(filteredImages);
            }
            
            loadingElement.classList.add('hidden');
        }, 500);
    }
    
    // Render images to the grid
    function renderImages(images) {
        imageGrid.innerHTML = '';
        
        images.forEach(image => {
            // Create image card
            const card = document.createElement('div');
            card.className = 'image-card';
            if (image.height > 330) {
                card.classList.add('tall-item');
            }
            
            // Create image element
            const img = document.createElement('img');
            img.src = `${image.url}?auto=format&fit=crop&w=800&q=80`;
            img.alt = image.alt;
            img.loading = 'lazy';
            
            // Create overlay
            const overlay = document.createElement('div');
            overlay.className = 'image-overlay';
            
            // Author info
            const authorInfo = document.createElement('div');
            authorInfo.className = 'flex justify-between items-center';
            
            const author = document.createElement('p');
            author.className = 'font-medium text-sm';
            author.textContent = image.author;
            
            const location = document.createElement('p');
            location.className = 'text-xs text-gray-300';
            location.textContent = image.location;
            
            authorInfo.appendChild(author);
            authorInfo.appendChild(location);
            
            // Type tags
            const typeContainer = document.createElement('div');
            typeContainer.className = 'flex flex-wrap gap-2 mt-2';
            
            image.type.forEach(type => {
                const tag = document.createElement('span');
                tag.className = 'text-xs px-2 py-1 bg-black/30 backdrop-blur-sm rounded-full';
                tag.textContent = type.charAt(0).toUpperCase() + type.slice(1);
                typeContainer.appendChild(tag);
            });
            
            // Append elements
            overlay.appendChild(authorInfo);
            overlay.appendChild(typeContainer);
            card.appendChild(img);
            card.appendChild(overlay);
            
            // Add click event to show image detail
            card.addEventListener('click', () => {
                showImageDetail(image);
            });
            
            imageGrid.appendChild(card);
        });
    }
    
    // Show image detail modal
    function showImageDetail(image) {
        // Create modal container
        const modal = document.createElement('div');
        modal.className = 'image-detail';
        modal.id = `image-detail-${image.id}`;
        
        // Create modal content
        const content = document.createElement('div');
        content.className = 'image-detail-content';
        
        // Close button
        const closeButton = document.createElement('button');
        closeButton.className = 'image-detail-close';
        closeButton.innerHTML = '<i data-lucide="x" class="w-5 h-5"></i>';
        closeButton.addEventListener('click', () => {
            modal.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
            document.body.style.overflow = '';
        });
        
        // Image
        const img = document.createElement('img');
        img.src = `${image.url}?auto=format&fit=crop&w=1200&q=90`;
        img.alt = image.alt;
        img.className = 'image-detail-img mx-auto';
        
        // Image info
        const infoContainer = document.createElement('div');
        infoContainer.className = 'max-w-3xl mx-auto w-full p-4';
        
        const title = document.createElement('h3');
        title.className = 'text-2xl font-bold mb-2';
        title.textContent = image.alt;
        
        const authorInfo = document.createElement('div');
        authorInfo.className = 'flex items-center gap-2 mb-6';
        
        const authorText = document.createElement('p');
        authorText.className = 'text-sm text-gray-600';
        authorText.textContent = `摄影师: ${image.author} · ${image.location}`;
        
        authorInfo.appendChild(authorText);
        
        const typeTitle = document.createElement('h4');
        typeTitle.className = 'text-sm font-medium uppercase tracking-wider text-gray-500 mb-2';
        typeTitle.textContent = '秃头类型';
        
        const typeContainer = document.createElement('div');
        typeContainer.className = 'flex flex-wrap gap-2';
        
        image.type.forEach(type => {
            const tag = document.createElement('span');
            tag.className = 'text-sm px-3 py-1 bg-gray-100 text-gray-800 rounded-full';
            tag.textContent = type.charAt(0).toUpperCase() + type.slice(1);
            typeContainer.appendChild(tag);
        });
        
        // Append all elements
        infoContainer.appendChild(title);
        infoContainer.appendChild(authorInfo);
        infoContainer.appendChild(typeTitle);
        infoContainer.appendChild(typeContainer);
        
        content.appendChild(img);
        content.appendChild(infoContainer);
        
        modal.appendChild(closeButton);
        modal.appendChild(content);
        
        // Add to body and show
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Force reflow before adding active class for animation
        modal.offsetWidth;
        modal.classList.add('active');
        
        // Initialize Lucide icons in the modal
        lucide.createIcons({
            attrs: {
                'stroke-width': 1.5
            }
        });
    }
    
    // Initial load
    searchImages();
});
