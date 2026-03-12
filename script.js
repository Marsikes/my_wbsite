// 导航栏高亮当前页面
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
});

// 导航栏滚动效果
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (!navbar) return;

    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        navbar.style.boxShadow = 'var(--shadow)';
    } else {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    }

    lastScroll = currentScroll;
});

// 元素滚动进入视图动画
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            entry.target.style.opacity = '1'; // 确保元素可见
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// 观察所有需要动画的元素
document.querySelectorAll('.portfolio-card, .certificate-card, .contact-card, .about-card, .sidebar-card, .nav-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.6s ease-out'; // 添加过渡效果
    observer.observe(el);
});

// 卡片悬停效果
document.querySelectorAll('.portfolio-card, .certificate-card, .contact-card, .nav-card, .about-card, .sidebar-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        // 保存当前的transform值
        const currentTransform = this.style.transform || '';
        this.style.transform = currentTransform + ' translateY(-4px)';
        this.style.opacity = '1'; // 确保悬停时元素可见
    });

    card.addEventListener('mouseleave', function() {
        // 恢复到只有translateY的状态或清除transform
        if (this.style.transform.includes('translateY(-4px)')) {
            this.style.transform = this.style.transform.replace(' translateY(-4px)', '');
        }
        if (!this.style.transform) {
            this.style.transform = '';
        }
    });
});

// 社交链接悬停效果
document.querySelectorAll('.social-link, .document-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(8px)';
    });

    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(4px)';
    });

    // 初始化时确保链接可见
    link.style.opacity = '1';
});

// 按钮点击效果
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        // 添加点击动画
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// 页面加载完成提示
window.addEventListener('load', () => {
    console.log('个人主页加载完成!');
    console.log('当前页面:', window.location.pathname);

    // 如果是首页,显示快速导航提示
    if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
        console.log('提示:点击快速导航卡片可以跳转到其他页面');
    }

    // 检查copyWechatLink函数是否可用
    if (typeof copyWechatLink === 'function') {
        console.log('copyWechatLink 函数已加载');
    } else {
        console.error('copyWechatLink 函数未找到!');
    }
});

// 为所有锚点链接添加平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') {
            e.preventDefault();
            return;
        }

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// 导航菜单移动端切换(如果需要)
const navToggle = document.querySelector('.nav-toggle');
if (navToggle) {
    const navMenu = document.querySelector('.nav-menu');
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// 添加页面切换时的过渡效果
document.addEventListener('DOMContentLoaded', () => {
    // 确保所有卡片元素在页面加载后立即可见
    setTimeout(() => {
        document.querySelectorAll('.portfolio-card, .certificate-card, .contact-card, .about-card, .sidebar-card, .nav-card').forEach(el => {
            el.style.opacity = '1';
            el.classList.add('animate-fade-in');
        });
    }, 300);
});

// 外部链接在新标签页打开
document.querySelectorAll('a[href^="http"]').forEach(link => {
    if (!link.hasAttribute('target')) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    }
});

// 标签切换功能
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有active类
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // 添加active类到当前按钮和对应内容
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
});

// 快速导航卡片点击跳转
document.querySelectorAll('.nav-card').forEach(card => {
    card.addEventListener('click', function() {
        const onclick = this.getAttribute('onclick');
        if (onclick && onclick.includes('location.href')) {
            const url = onclick.match(/location\.href='([^']+)'/);
            if (url && url[1]) {
                // 添加淡出效果
                document.body.style.opacity = '0';
                setTimeout(() => {
                    window.location.href = url[1];
                }, 300);
            }
        }
    });
});

// 统计数字动画
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + (element.dataset.suffix || '');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// 当证书页面的统计数字进入视图时触发动画
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const match = text.match(/(\d+)/);
                if (match) {
                    const targetValue = parseInt(match[1]);
                    stat.dataset.suffix = text.replace(/\d+/, '');
                    animateValue(stat, 0, targetValue, 1000);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const certificatesStats = document.querySelector('.certificates-stats');
if (certificatesStats) {
    statsObserver.observe(certificatesStats);
}

// 证书弹窗功能
function openCertificateModal(certificateUrl) {
    console.log('openCertificateModal 被调用, 参数:', certificateUrl);

    const modal = document.getElementById('certificateModal');
    const iframe = document.getElementById('certificate-frame');

    console.log('modal:', modal);
    console.log('iframe:', iframe);

    if (modal && iframe) {
        // 判断文件类型
        const isPDF = certificateUrl.toLowerCase().endsWith('.pdf');
        const isPPTX = certificateUrl.toLowerCase().endsWith('.pptx');
        const isImage = certificateUrl.toLowerCase().match(/\.(jpg|jpeg|png|gif|webp)$/i);

        if (isPDF) {
            // PDF文件使用iframe预览
            iframe.src = certificateUrl;
            iframe.style.display = 'block';

            const modalBody = document.querySelector('.modal-body');
            modalBody.innerHTML = '<iframe id="certificate-frame" class="certificate-frame"></iframe>';
            const newIframe = document.getElementById('certificate-frame');
            newIframe.src = certificateUrl;
        } else if (isPPTX) {
            // PPTX文件,提示用户下载或在新标签页打开
            const modalBody = document.querySelector('.modal-body');
            modalBody.innerHTML = `
                <div style="padding: 3rem; text-align: center;">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">📊</div>
                    <h3 style="margin-bottom: 1rem; color: var(--text-color);">演示文稿文件</h3>
                    <p style="margin-bottom: 2rem; color: var(--text-light);">
                        此文件是PowerPoint演示文稿(.pptx),无法在浏览器中直接预览。
                    </p>
                    <a href="${certificateUrl}" download style="
                        display: inline-block;
                        padding: 0.75rem 2rem;
                        background: var(--primary-color);
                        color: white;
                        text-decoration: none;
                        border-radius: 8px;
                        font-weight: 600;
                        transition: all 0.3s ease;
                    " onmouseover="this.style.background='var(--secondary-color)'" onmouseout="this.style.background='var(--primary-color)'">
                        📥 下载文件
                    </a>
                    <p style="margin-top: 1rem; font-size: 0.875rem; color: var(--text-light);">
                        下载后请使用Microsoft PowerPoint或其他演示软件打开
                    </p>
                </div>
            `;
        } else if (isImage) {
            // 图片文件使用img标签
            const modalBody = document.querySelector('.modal-body');
            modalBody.innerHTML = '';

            const img = document.createElement('img');
            img.src = certificateUrl;
            img.style.width = '100%';
            img.style.height = 'auto';
            img.style.maxHeight = '80vh';
            img.style.objectFit = 'contain';
            img.style.display = 'block';
            modalBody.appendChild(img);
        } else {
            // 其他文件类型
            const modalBody = document.querySelector('.modal-body');
            modalBody.innerHTML = `
                <div style="padding: 3rem; text-align: center;">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">📄</div>
                    <h3 style="margin-bottom: 1rem; color: var(--text-color);">无法预览此文件</h3>
                    <p style="margin-bottom: 2rem; color: var(--text-light);">
                        此文件类型无法在浏览器中直接预览。
                    </p>
                    <a href="${certificateUrl}" download style="
                        display: inline-block;
                        padding: 0.75rem 2rem;
                        background: var(--primary-color);
                        color: white;
                        text-decoration: none;
                        border-radius: 8px;
                        font-weight: 600;
                        transition: all 0.3s ease;
                    " onmouseover="this.style.background='var(--secondary-color)'" onmouseout="this.style.background='var(--primary-color)'">
                        📥 下载文件
                    </a>
                </div>
            `;
        }

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // 禁止背景滚动
    }
}

function closeCertificateModal() {
    const modal = document.getElementById('certificateModal');

    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = ''; // 恢复背景滚动

        // 重置modal-body为初始状态
        const modalBody = document.querySelector('.modal-body');
        if (modalBody) {
            modalBody.innerHTML = '<iframe id="certificate-frame" class="certificate-frame"></iframe>';
        }
    }
}

// 点击遮罩层关闭弹窗
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('certificateModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal || e.target.classList.contains('modal-overlay')) {
                closeCertificateModal();
            }
        });
    }
});

// ESC键关闭弹窗
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCertificateModal();
    }
});

// 显示微信小程序链接
function showWechatLink() {
    const wechatLink = '#小程序://梧桐鸿鹄/cELMLXVpxzBcZsG';

    // 先尝试复制
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(wechatLink).then(function() {
            showNotification('链接已复制!请在微信中打开以访问小程序');
        }).catch(function(err) {
            // 复制失败,使用alert显示链接
            alert('微信小程序链接:\n\n' + wechatLink + '\n\n请复制后,在微信中打开');
        });
    } else {
        // 使用传统方法复制
        const textarea = document.createElement('textarea');
        textarea.value = wechatLink;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);

        try {
            textarea.select();
            document.execCommand('copy');
            showNotification('链接已复制!请在微信中打开以访问小程序');
        } catch (err) {
            // 复制失败,显示提示
            alert('微信小程序链接:\n\n' + wechatLink + '\n\n请复制后,在微信中打开');
        } finally {
            document.body.removeChild(textarea);
        }
    }
}

// 显示通知提示
function showNotification(message) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(37, 99, 235, 0.95);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 5000;
        font-weight: 500;
        animation: slideDown 0.3s ease-out;
    `;

    // 添加动画样式
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateX(-50%) translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    // 添加到页面
    document.body.appendChild(notification);

    // 3秒后移除
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}
