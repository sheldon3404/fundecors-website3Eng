// FUNDÉCORS 网站交互脚本

document.addEventListener('DOMContentLoaded', function() {
    // 淘宝下单功能
    window.openTaobao = function() {
        // 从localStorage获取淘宝设置
        const adminData = localStorage.getItem('fundecors-admin-data');
        let taobaoUrl = 'https://item.taobao.com/item.htm?abbucket=19&id=987129727556&loginBonus=1&mi_id=0000QEWd4ooYC2zonLtpYHrzsFrgnc5TuyQa8cRiwm6v2cU&ns=1&priceTId=214780eb17655275474714254e1700&skuId=6122053114431&spm=a21n57.sem.item.7.283c3903XuFiJO&utparam=%7B%22aplus_abtest%22%3A%220291a7eaf030a37f19c0f54d65fa4c5b%22%7D&xxc=taobaoSearch';
        let newWindow = true;
        
        if (adminData) {
            try {
                const data = JSON.parse(adminData);
                if (data.settings?.taobao?.enabled && data.settings?.taobao?.url) {
                    taobaoUrl = data.settings.taobao.url;
                    newWindow = data.settings.taobao.newWindow;
                }
            } catch (e) {
                console.log('无法解析管理员数据');
            }
        }
        
        if (newWindow) {
            window.open(taobaoUrl, '_blank');
        } else {
            window.location.href = taobaoUrl;
        }
    };
    
    // 下载规格书功能
    window.downloadSpec = function(series) {
        // 模拟下载功能
        const specs = {
            'FTH': 'FTH系列大功率厚膜电阻规格书.pdf',
            'FTP': 'FTP系列精密厚膜电阻规格书.pdf',
            'FHV': 'FHV系列高压厚膜电阻规格书.pdf'
        };
        
        // 创建提示信息
        const message = `正在下载: ${specs[series]}\n\n如需更多详细规格信息，请联系客服！`;
        
        // 显示提示（可以用更美观的弹窗替代）
        if (confirm(message)) {
            // 实际项目中这里应该是真实的下载链接
            console.log(`下载 ${specs[series]}`);
            alert('规格书下载功能已启动！如有需要请联系客服获取完整版。');
        }
    };
    
    // 轮播图功能
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    // 轮播图自动播放
    function nextSlide() {
        const nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }

    // 每5秒切换一次
    if (slides.length > 0) {
        setInterval(nextSlide, 5000);

        // 点击指示点切换
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => showSlide(index));
        });
    }
    
    // 移动端菜单切换
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }

    // 导航菜单激活状态
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 产品卡片悬停效果
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // 页面滚动时的导航栏效果
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (header) {
            if (scrollTop > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
            } else {
                header.style.background = 'transparent';
                header.style.backdropFilter = 'none';
            }
        }
        
        lastScrollTop = scrollTop;
    });

    // 语言切换功能
    let currentLang = localStorage.getItem('selectedLanguage') || 'zh';
    
    function switchLanguage(lang) {
        // 更新当前语言
        currentLang = lang;
        localStorage.setItem('selectedLanguage', lang);
        
        // 更新语言按钮状态
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            }
        });
        
        // 更新所有带有data-zh和data-en属性的元素
        document.querySelectorAll('[data-zh][data-en]').forEach(element => {
            const text = lang === 'zh' ? element.getAttribute('data-zh') : element.getAttribute('data-en');
            
            // 特殊处理不同类型的元素
            if (element.tagName === 'BUTTON' || element.tagName === 'A') {
                const icon = element.querySelector('i');
                if (icon) {
                    element.innerHTML = `<i class="${icon.className}"></i> <span>${text}</span>`;
                } else {
                    element.textContent = text;
                }
            } else if (element.tagName === 'TEXTAREA') {
                // 处理textarea的placeholder
                const zhPlaceholder = element.getAttribute('data-zh-placeholder');
                const enPlaceholder = element.getAttribute('data-en-placeholder');
                if (zhPlaceholder && enPlaceholder) {
                    element.placeholder = lang === 'zh' ? zhPlaceholder : enPlaceholder;
                }
            } else if (element.tagName === 'TD' || element.tagName === 'DIV' || element.tagName === 'SPAN') {
                element.textContent = text;
            } else {
                element.textContent = text;
            }
        });
        
        // 更新select选项
        document.querySelectorAll('select option[data-zh][data-en]').forEach(option => {
            const zhText = option.getAttribute('data-zh');
            const enText = option.getAttribute('data-en');
            if (zhText && enText) {
                option.textContent = lang === 'zh' ? zhText : enText;
            }
        });
        
        // 更新淘宝按钮
        updateTaobaoButtons();
    }
    
    // 绑定语言切换按钮事件
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchLanguage(this.getAttribute('data-lang'));
        });
    });
    
    // 初始化语言
    switchLanguage(currentLang);
    
    // 更新淘宝按钮功能
    function updateTaobaoButtons() {
        const adminData = localStorage.getItem('fundecors-admin-data');
        let taobaoSettings = {
            enabled: true,
            buttonText: { zh: '淘宝下单', en: 'Order on Taobao' },
            icon: 'fab fa-qq'
        };
        
        if (adminData) {
            try {
                const data = JSON.parse(adminData);
                if (data.settings?.taobao) {
                    taobaoSettings = data.settings.taobao;
                }
            } catch (e) {
                console.log('无法解析管理员数据');
            }
        }
        
        // 更新所有淘宝按钮
        const taobaoButtons = document.querySelectorAll('.taobao-btn, [onclick*="openTaobao"]');
        taobaoButtons.forEach(button => {
            // 获取语言属性
            const currentLang = localStorage.getItem('selectedLanguage') || 'zh';
            
            // 如果按钮有data-zh和data-en属性，使用语言切换逻辑
            if (button.hasAttribute('data-zh') && button.hasAttribute('data-en')) {
                const text = currentLang === 'en' ? button.getAttribute('data-en') : button.getAttribute('data-zh');
                // 保留图标，更新文本
                const icon = button.querySelector('i');
                if (icon) {
                    button.innerHTML = `<i class="${icon.className}"></i> <span>${text}</span>`;
                } else {
                    button.textContent = text;
                }
            } else {
                // 使用淘宝设置逻辑
                const text = taobaoSettings.buttonText[currentLang] || taobaoSettings.buttonText.zh;
                const icon = button.querySelector('i');
                if (icon) {
                    button.innerHTML = `<i class="${icon.className}"></i> ${text}`;
                } else {
                    button.textContent = text;
                }
            }
        });
        
        // 隐藏或显示淘宝相关元素
        const taobaoSections = document.querySelectorAll('#taobao-order, .taobao-section');
        taobaoSections.forEach(section => {
            section.style.display = taobaoSettings.enabled ? 'block' : 'none';
        });
    }
    
    console.log('FUNDÉCORS 双语网站已加载完成');
});