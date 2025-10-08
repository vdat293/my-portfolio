        // Kích hoạt icon
        lucide.createIcons();
        
        // Xử lý menu trên di động
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Đóng menu di động khi nhấn vào một liên kết
        const mobileMenuLinks = mobileMenu.getElementsByTagName('a');
        for (let i = 0; i < mobileMenuLinks.length; i++) {
            mobileMenuLinks[i].addEventListener('click', () => {
                 mobileMenu.classList.add('hidden');
            });
        }

        // --- Hiệu ứng cuộn trang & Gõ chữ ---
        const animatedElements = document.querySelectorAll('.scroll-animate');
        let typingAnimationInitialized = false; // Cờ để đảm bảo hiệu ứng chỉ chạy 1 lần

        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');

                    // Kiểm tra xem phần tử đang hiển thị có chứa mục tiêu gõ chữ không
                    const typingTarget = entry.target.querySelector('#typing-effect');
                    if (typingTarget && !typingAnimationInitialized) {
                        const typed = new Typed('#typing-effect', {
                            strings: ['Nguyễn Vũ Đạt', 'Sinh viên K27 CNTT'], // Các chuỗi văn bản sẽ được gõ
                            typeSpeed: 75, // Tốc độ gõ
                            backSpeed: 50, // Tốc độ xóa
                            backDelay: 1500, // Thời gian chờ trước khi xóa
                            loop: true, // Lặp lại hiệu ứng
                            smartBackspace: true, // Chỉ xóa phần khác biệt
                            cursorChar: '▋', // Ký tự con trỏ
                        });
                        typingAnimationInitialized = true; // Đánh dấu là đã khởi tạo
                    }
                }
            });
        }, {
            threshold: 0.1 // Kích hoạt khi 10% của phần tử hiển thị
        });

        animatedElements.forEach(el => {
            scrollObserver.observe(el);
        });


        // --- Đánh dấu link điều hướng đang hoạt động ---
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('header nav a');
        const mobileNavLinks = document.querySelectorAll('#mobile-menu a');

        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    
                    const updateActiveLink = (links) => {
                        links.forEach(link => {
                            link.classList.remove('nav-active');
                            if (link.getAttribute('href') === `#${id}`) {
                                link.classList.add('nav-active');
                            }
                        });
                    };

                    updateActiveLink(navLinks);
                    updateActiveLink(mobileNavLinks);
                }
            });
        }, {
            rootMargin: '-50% 0px -50% 0px'
        });

        sections.forEach(section => {
            navObserver.observe(section);
        });