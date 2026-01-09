// WebHub UI - 纯 UI 交互逻辑
const WebHubUI = {
    // 外部钩子：当滚动到底部时调用
    onReachBottom: null,

    // 元素引用
    elements: {
        masonryContainer: document.getElementById('masonryContainer'),
        loadingMore: document.getElementById('loadingMore'),
        modalOverlay: document.getElementById('modalOverlay'),
        toast: document.getElementById('toast'),
        postForm: document.getElementById('postForm')
    },

    // 初始化 UI 事件
    init: function () {
        const { postBtn, modalOverlay, closeModal, postForm } = {
            postBtn: document.getElementById('postBtn'),
            modalOverlay: document.getElementById('modalOverlay'),
            closeModal: document.getElementById('closeModal'),
            postForm: document.getElementById('postForm')
        };
        const header = document.querySelector('.glass-header');

        // --- 模态框交互 ---
        postBtn.addEventListener('click', () => {
            modalOverlay.classList.add('active');
        });

        closeModal.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });

        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });

        // --- 滚动交互 ---
        let lastScrollTop = 0;
        window.addEventListener('scroll', () => {
            const { scrollTop, scrollHeight, clientHeight } = document.documentElement;

            // 1. 导航栏自动显隐逻辑 (保持原逻辑)
            if (scrollTop <= 0) {
                header.classList.remove('hidden');
            } else if (scrollTop < lastScrollTop) {
                header.classList.add('hidden');
            } else {
                header.classList.remove('hidden');
            }
            lastScrollTop = Math.max(0, scrollTop);

            // 2. 触底检测 (距离底部 100px)
            if (scrollTop + clientHeight >= scrollHeight - 100) {
                if (typeof WebHubUI.onReachBottom === 'function') {
                    WebHubUI.onReachBottom();
                }
            }
        });

        // --- 点赞委托 (Event Delegation) ---
        this.elements.masonryContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.like-btn');
            if (btn) {
                const card = btn.closest('.message-card');
                const id = card ? card.dataset.id : null;

                if (typeof WebHubUI.onLike === 'function') {
                    WebHubUI.onLike(id, btn);
                }
            }
        });
    },

    // --- 公用 UI 方法 ---

    // 显示 Toast 提示
    showToast: function (msg) {
        const toast = this.elements.toast;
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    },

    // 切换点赞状态 UI
    updateLikeState: function (btn, isLiked) {
        const icon = btn.querySelector('i');
        if (isLiked) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            icon.style.color = '#e74c3c';
            btn.classList.add('active');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            icon.style.color = '';
            btn.classList.remove('active');
        }
    },

    // 关闭模态框并重置表单
    closeModal: function () {
        this.elements.modalOverlay.classList.remove('active');
        this.elements.postForm.reset();
    },

    // 更新加载状态 UI
    // status: 'loading' | 'stop' | 'no-more'
    updateLoadingState: function (status) {
        const loadingMore = this.elements.loadingMore;
        if (!loadingMore) return;

        if (status === 'loading') {
            loadingMore.style.display = 'block';
            loadingMore.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 正在加载更多美好...';
        } else if (status === 'no-more') {
            loadingMore.style.display = 'block';
            loadingMore.innerHTML = "🌸 到底啦，没有更多了~";
        } else {
            loadingMore.style.display = 'none';
        }
    },

    // 渲染单张卡片
    // msg: 数据对象
    // method: 'append' (追加) | 'prepend' (插入头部)
    renderCard: function (msg, method = 'append') {
        const div = document.createElement('div');
        div.className = 'message-card';
        // 绑定 ID
        if (msg.id) div.dataset.id = msg.id;

        const isLiked = msg.liked || false;

        div.innerHTML = `
            <div class="card-header">
                <img src="${msg.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${Math.random()}`}" alt="avatar" class="avatar">
                <span class="nickname">${this.escapeHtml(msg.nickname)}</span>
            </div>
            <div class="card-body">
                <p>${this.escapeHtml(msg.content)}</p>
            </div>
            <div class="card-footer">
                <span class="time">${msg.createdAt || msg.createTime || '刚刚'}</span>
                <button class="like-btn ${isLiked ? 'active' : ''}">
                    <i class="${isLiked ? 'fas' : 'far'} fa-heart" style="${isLiked ? 'color: #e74c3c;' : ''}"></i>
                </button>
            </div>
        `;

        if (method === 'prepend') {
            this.elements.masonryContainer.insertBefore(div, this.elements.masonryContainer.firstChild);
        } else {
            this.elements.masonryContainer.appendChild(div);
        }
    },

    // HTML 转义工具
    escapeHtml: function (unsafe) {
        if (!unsafe) return "";
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
};

// 启动 UI 监听
document.addEventListener('DOMContentLoaded', WebHubUI.init);

// 将 WebHubUI 挂载到 window 以便 HTML 调用
window.WebHubUI = WebHubUI;
