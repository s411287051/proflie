// 網站資料 (Data-Driven)
const skillsData = [
    {
        category: "Programming",
        icon: "fas fa-code",
        skills: ["Python", "JavaScript", "HTML/CSS", "C++"]
    },
    {
        category: "AI / ML",
        icon: "fas fa-brain",
        skills: ["OpenCV", "MediaPipe", "YOLO", "PyTorch"]
    },
    {
        category: "Tools & Others",
        icon: "fas fa-tools",
        skills: ["Git", "Linux", "ROS", "MATLAB"]
    }
];

const projectsData = [
    {
        title: "PCB 缺孔檢測系統",
        description: "基於 YOLO 目標檢測演算法的工業自動化光學檢測 (AOI) 系統，用於實時識別印刷電路板上的缺孔瑕疵，提升產線良率。",
        tech: ["Python", "YOLOv8", "OpenCV"],
        image: "project-pcb.png",
        github: "#",
        demo: "#"
    },
    {
        title: "心流特徵分析系統 (rPPG)",
        description: "利用臉部影片提取 rPPG (遠端光體積變化描記圖) 訊號，分析心率變異性 (HRV) 以量化使用者的心流狀態與專注度。",
        tech: ["Python", "MediaPipe", "Signal Processing"],
        image: "project-rppg.png",
        github: "#",
        demo: "#"
    },
    {
        title: "機電系統數學建模",
        description: "針對倒立擺等機電系統進行數學建模與控制律設計，並透過模擬驗證 PID 控制器的穩定性與強健性。",
        tech: ["MATLAB", "Simulink", "Control Theory"],
        image: "project-control.png",
        github: "#",
        demo: "#"
    }
];

// 動態渲染 Skills 區塊
function renderSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;

    skillsData.forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'skill-category';
        
        const tagsHtml = category.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('');
        
        categoryDiv.innerHTML = `
            <h3><i class="${category.icon}"></i> ${category.category}</h3>
            <div class="skill-tags">
                ${tagsHtml}
            </div>
        `;
        container.appendChild(categoryDiv);
    });
}

// 動態渲染 Projects 區塊
function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;

    projectsData.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        
        const techHtml = project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');
        
        card.innerHTML = `
            <div class="project-img">
                <img src="${project.image}" alt="${project.title}" onerror="this.src='https://via.placeholder.com/400x250/1e293b/8b5cf6?text=Image+Not+Found'">
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <div class="project-tech">
                    ${techHtml}
                </div>
                <p class="project-desc">${project.description}</p>
                <div class="project-links">
                    <a href="${project.github}" class="project-link"><i class="fab fa-github"></i> GitHub</a>
                    <a href="${project.demo}" class="project-link"><i class="fas fa-external-link-alt"></i> Demo</a>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// 平滑滾動效果
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 滾動顯示動畫 (Scroll Reveal)
function setupScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;
        
        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    // 初始觸發一次
    revealOnScroll();
}

// --- 自訂游標效果 (Custom Cursor) ---
function setupCustomCursor() {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    if (!cursorDot || !cursorOutline || window.innerWidth <= 768) return;

    window.addEventListener('mousemove', function(e) {
        const posX = e.clientX;
        const posY = e.clientY;
        
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 150, fill: "forwards" });
    });

    const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-tag, .btn, .social-btn');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursorOutline.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hovering'));
    });
}

// --- 卡片 3D 傾斜效果 (3D Tilt Effect) ---
function setupTiltEffect() {
    const cards = document.querySelectorAll('.project-card');
    if (window.innerWidth <= 768) return; // 手機版不啟用
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; 
            const y = e.clientY - rect.top;  
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -8; // 最大傾斜 8 度
            const rotateY = ((x - centerX) / centerX) * 8;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    renderSkills();
    renderProjects();
    setupSmoothScrolling();
    setupScrollReveal();
    setupCustomCursor();
    setupTiltEffect();
});