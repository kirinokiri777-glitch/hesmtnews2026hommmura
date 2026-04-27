/* ============================================
   HESMTNEWS - Firebase Synced Interactive Scripts
   港区立本村小学校 6年生ニュースサイト
   ============================================ */

// ========== FIREBASE CONFIG ==========
const DEBUG = true; // デバッグログを有効にする
const firebaseConfig = {

    apiKey: "AIzaSyAdJgBpDjqUFb7Bb8EudCQRXJ9lcL2RgL4",
    authDomain: "hesmtnews.firebaseapp.com",
    databaseURL: "https://hesmtnews-default-rtdb.firebaseio.com",
    projectId: "hesmtnews",
    storageBucket: "hesmtnews.firebasestorage.app",
    messagingSenderId: "957359143840",
    appId: "1:957359143840:web:f2e08b1a1fb65c926e02c5",
    measurementId: "G-9XRHK90XGL"
};

// Firebase初期化
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const storage = firebase.storage();

// ========== CONFIG ==========
// パスワードを変更するにはここを編集してください
const ADMIN_PASSWORD = 'hesmtnews2026';

// ========== DEFAULT DATA ==========
const DEFAULT_ARTICLES = [
    {
        id: 'default-1',
        title: '6年生としての新学期がスタート！',
        category: 'event',
        emoji: '🌸',
        excerpt: 'いよいよ最高学年としての1年が始まりました。新しいクラスメイト、新しい先生、そして新しい目標。6年生全員で力を合わせて、最高の1年にしていきましょう！',
        body: 'いよいよ最高学年としての1年が始まりました。新しいクラスメイト、新しい先生、そして新しい目標。6年生全員で力を合わせて、最高の1年にしていきましょう！\n\n入学式では在校生代表として立派にあいさつができました。新1年生のみなさんも、とてもかわいらしく、これから一緒に学校生活を送るのが楽しみです。\n\n今年度の6年生のテーマは「挑戦と成長」。勉強も運動も、そして友達との関わりも、全力で頑張っていきます。HESMTNEWS係として、そんな毎日をしっかりとお届けしていきます！\n\nこれからも応援よろしくお願いします！',
        date: '2026年4月21日',
        featured: true
    },
    {
        id: 'default-2',
        title: '全国学力テストを実施しました',
        category: 'study',
        emoji: '📖',
        excerpt: '4月18日に全国学力・学習状況調査が行われました。国語と算数のテストに6年生全員が真剣に取り組みました。',
        body: '4月18日に全国学力・学習状況調査が行われました。国語と算数のテストに6年生全員が真剣に取り組みました。\n\nテストは午前中いっぱいかけて行われ、みんな集中して問題に向き合っていました。難しい問題もありましたが、最後まであきらめずに頑張る姿がたくさん見られました。\n\n結果が届くのは夏頃の予定です。今回の経験を今後の学習に活かしていきましょう！',
        date: '2026年4月18日',
        featured: false
    },
    {
        id: 'default-3',
        title: '体育の授業でサッカーが始まりました',
        category: 'sports',
        emoji: '⚽',
        excerpt: '今週から体育ではサッカーの授業がスタート！チームに分かれて作戦を考え、みんなで協力してプレーしています。',
        body: '今週から体育ではサッカーの授業がスタートしました！\n\nチームに分かれて作戦を考え、みんなで協力してプレーしています。パスをつなげてゴールを目指す姿は、まさにチームワークの見本です。\n\n体育の授業では、技術だけでなく「仲間と協力する力」も大切にしています。勝っても負けても、お互いをたたえ合えるスポーツマンシップが素晴らしいです。',
        date: '2026年4月16日',
        featured: false
    },
    {
        id: 'default-4',
        title: '1年生のお世話係がスタート',
        category: 'life',
        emoji: '🎵',
        excerpt: '6年生が1年生のお世話をする活動が始まりました。朝の準備を手伝ったり、休み時間に一緒に遊んだりしています。',
        body: '6年生が1年生のお世話をする活動が始まりました。\n\n朝の準備を手伝ったり、休み時間に一緒に遊んだりしています。最初は緊張していた1年生も、やさしい6年生のおかげで笑顔が増えてきました。\n\n「ありがとう」と言ってもらえると、とっても嬉しいです。最高学年として頼りにされる喜びを感じています。',
        date: '2026年4月14日',
        featured: false
    },
    {
        id: 'default-5',
        title: '委員会活動が決定！',
        category: 'event',
        emoji: '🏫',
        excerpt: '今年度の委員会活動が決まりました。それぞれの委員会で6年生がリーダーシップを発揮して頑張ります！',
        body: '今年度の委員会活動が決まりました。\n\nそれぞれの委員会で6年生がリーダーシップを発揮して頑張ります！委員長・副委員長もすべて6年生から選ばれました。\n\n学校をよりよくするために、みんなでアイデアを出し合って活動していきます。',
        date: '2026年4月10日',
        featured: false
    },
    {
        id: 'default-6',
        title: '理科の実験「ものの燃え方」',
        category: 'study',
        emoji: '🔬',
        excerpt: '理科の授業で「ものの燃え方と空気」の実験を行いました。酸素・二酸化炭素・窒素の働きについて学びました。',
        body: '理科の授業で「ものの燃え方と空気」の実験を行いました。\n\n集気びんの中でろうそくを燃やし、酸素・二酸化炭素・窒素がそれぞれどのような働きをするのか調べました。\n\n実験の結果、ものが燃えるには酸素が必要であることがわかりました。石灰水が白くにごる様子に、みんな驚いていました！',
        date: '2026年4月8日',
        featured: false
    },
    {
        id: 'default-7',
        title: '新しい学級目標を決めました',
        category: 'life',
        emoji: '🌱',
        excerpt: 'クラスみんなで話し合い、今年度の学級目標を決めました。「全力・協力・努力」を合言葉に頑張ります！',
        body: 'クラスみんなで話し合い、今年度の学級目標を決めました。\n\n「全力・協力・努力」を合言葉に、素晴らしい1年にしよう！\n\nみんなの意見を集めて、クラス全員が賛成できる目標になりました。この目標を教室に掲示して、毎日意識して過ごしていきます。',
        date: '2026年4月7日',
        featured: false
    }
];

const DEFAULT_SURVEYS = [
    {
        id: 'default-survey-1',
        question: '6年生で一番楽しみな行事は？',
        options: ['修学旅行', '運動会', '学芸会', '社会科見学'],
        votes: [12, 8, 5, 3],
        createdAt: '2026年4月20日'
    }
];

const DEFAULT_SCHEDULE = [
    { day: "7", month: "4月", title: "始業式・入学式", desc: "新学期のスタート！新しい1年生を迎えます。", tag: "終了", tagClass: "tag-done" },
    { day: "14", month: "4月", title: "身体測定", desc: "身長と体重を測定します。どれくらい成長したかな？", tag: "終了", tagClass: "tag-done" },
    { day: "18", month: "4月", title: "全国学力テスト", desc: "国語・算数の学力テストです。", tag: "終了", tagClass: "tag-done" },
    { day: "22", month: "4月", title: "避難訓練", desc: "地震を想定した避難訓練を行います。", tag: "今日", tagClass: "tag-today" },
    { day: "25", month: "4月", title: "授業参観・保護者会", desc: "おうちの方に授業を見ていただきます。", tag: "予定", tagClass: "tag-upcoming" },
    { day: "29", month: "4月", title: "昭和の日（祝日）", desc: "お休みです。GWの始まり！", tag: "祝日", tagClass: "tag-holiday" }
];

const DEFAULT_LUNCH = [
    { day: "月曜日", emoji: "🍛", menu: "チキンカレーライス", items: "カレーライス,コーンサラダ,フルーツゼリー,牛乳" },
    { day: "火曜日", emoji: "🍜", menu: "味噌ラーメン", items: "味噌ラーメン,春巻き,ナムル,牛乳" },
    { day: "水曜日", emoji: "🍙", menu: "和風ハンバーグ", items: "ご飯,和風ハンバーグ,けんちん汁,牛乳" },
    { day: "木曜日", emoji: "🍝", menu: "スパゲティ", items: "ミートソーススパゲティ,ツナサラダ,りんご,牛乳" },
    { day: "金曜日", emoji: "🐟", menu: "鮭の塩焼き", items: "ご飯,鮭の塩焼き,豚汁,牛乳" }
];

const DEFAULT_MEMBERS = [
    { name: "編集長", role: "全体のまとめ役", desc: "記事の内容をチェックして、サイトを管理しています。", hue: 0, char: "編" },
    { name: "記者A", role: "取材・記事担当", desc: "学校中を駆け回って、最新ニュースを取材します。", hue: 210, char: "記" },
    { name: "記者B", role: "取材・記事担当", desc: "インタビューが得意！みんなの声を届けます。", hue: 160, char: "記" },
    { name: "カメラマン", role: "写真・イラスト担当", desc: "記事に使う写真やイラストを担当しています。", hue: 40, char: "写" },
    { name: "デザイナー", role: "デザイン担当", desc: "サイトのデザインやレイアウトを考えています。", hue: 280, char: "デ" },
    { name: "校正係", role: "チェック担当", desc: "記事の間違いがないか、しっかりチェックします。", hue: 100, char: "校" }
];

// ========== CATEGORY HELPERS ==========
const CAT_LABELS = { event: 'イベント', study: '学習', sports: 'スポーツ', life: '学校生活' };
const CAT_CLASSES = { event: 'cat-event', study: 'cat-study', sports: 'cat-sports', life: 'cat-life' };

// ========== FIREBASE DATA HELPERS ==========
/**
 * Firebase StorageへのアップロードをPromise化し、進捗状況をコールバックで通知する
 * @param {string} path 保存パス
 * @param {Blob|File} file アップロードするファイル
 * @param {Function} onProgress 進捗通知コールバック (percent) => void
 * @returns {Promise<string>} ダウンロードURL
 */
function uploadFileWithProgress(path, file, onProgress) {
    return new Promise((resolve, reject) => {
        const storageRef = storage.ref();
        const fileRef = storageRef.child(path);
        
        // メタデータを指定して、Firebase側での型推論をスキップ（高速化）
        const metadata = {
            contentType: file.type || 'image/jpeg',
            cacheControl: 'public,max-age=31536000'
        };

        const uploadTask = fileRef.put(file, metadata);

        // 開始直後に1%を表示して「動いている」安心感を与える
        if (typeof onProgress === 'function') onProgress(1);

        uploadTask.on('state_changed', 
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                const roundedProgress = Math.min(Math.round(progress), 99); // 完了までは99%で止める
                if (DEBUG) console.log(`Uploading ${path}: ${roundedProgress}%`);
                if (typeof onProgress === 'function') onProgress(roundedProgress);
            }, 
            (error) => {
                if (DEBUG) console.error("Upload failed:", error);
                reject(error);
            }, 
            () => {
                if (DEBUG) console.log(`Upload complete: ${path}`);
                if (typeof onProgress === 'function') onProgress(100);
                uploadTask.snapshot.ref.getDownloadURL().then((downloadURL) => {
                    resolve(downloadURL);
                }).catch(reject);
            }
        );

    });
}

// 記事データをFirebaseから取得（リアルタイム同期）
let cachedArticles = [];
let cachedSurveys = [];
let cachedStats = {}; // 閲覧数といいね数を保持
let firebaseReady = false;
let viewedInSession = new Set(); // 今回のセッションで閲覧済みの記事ID

function setupFirebaseListeners() {
    // 記事のリアルタイム同期
    db.ref('articles').on('value', (snapshot) => {
        const data = snapshot.val();
        cachedArticles = data ? Object.values(data) : [];
        firebaseReady = true;
        if (typeof renderNews === 'function' && document.getElementById('news-grid')) {
            renderNews(getCurrentFilter());
        }
    });

    // アンケートのリアルタイム同期
    db.ref('surveys').on('value', (snapshot) => {
        const data = snapshot.val();
        cachedSurveys = data ? Object.values(data) : [];
        if (typeof renderSurveys === 'function' && document.getElementById('survey-list')) {
            renderSurveys();
        }
    });

    // 給食のリアルタイム同期
    db.ref('lunch').on('value', (snapshot) => {
        window.cachedLunch = snapshot.val();
        if (typeof renderLunch === 'function') renderLunch();
    });

    // メンバーのリアルタイム同期
    db.ref('members').on('value', (snapshot) => {
        window.cachedMembers = snapshot.val();
        if (typeof renderMembers === 'function') renderMembers();
    });

    // スケジュールのリアルタイム同期
    db.ref('schedule').on('value', (snapshot) => {
        window.cachedSchedule = snapshot.val();
        if (typeof renderSchedule === 'function') renderSchedule();
    });

    // 削除済みデフォルト記事の同期
    db.ref('deleted_defaults').on('value', (snapshot) => {
        const data = snapshot.val();
        window._deletedDefaults = data ? Object.keys(data) : [];
        if (typeof renderNews === 'function' && document.getElementById('news-grid')) {
            renderNews(getCurrentFilter());
        }
    });

    // 削除済みデフォルトアンケートの同期
    db.ref('deleted_default_surveys').on('value', (snapshot) => {
        const data = snapshot.val();
        window._deletedDefaultSurveys = data ? Object.keys(data) : [];
        if (typeof renderSurveys === 'function' && document.getElementById('survey-list')) {
            renderSurveys();
        }
    });

    // 統計（閲覧数・いいね数）の同期
    db.ref('article_stats').on('value', (snapshot) => {
        cachedStats = snapshot.val() || {};
        if (typeof renderNews === 'function' && document.getElementById('news-grid')) {
            renderNews(getCurrentFilter());
        }
    });

    // ギャラリーのリアルタイム同期
    db.ref('gallery').on('value', (snapshot) => {
        const data = snapshot.val();
        window.cachedGallery = data ? Object.values(data) : [];
        // 日付降順にソート
        window.cachedGallery.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        if (typeof renderGallery === 'function') renderGallery();
    });

}

window._deletedDefaults = [];
window._deletedDefaultSurveys = [];

function getAllArticles() {
    const deletedIds = window._deletedDefaults || [];
    const defaults = DEFAULT_ARTICLES.filter(a => !deletedIds.includes(a.id));
    return [...cachedArticles, ...defaults];
}

function getAllSurveys() {
    const deletedIds = window._deletedDefaultSurveys || [];
    const defaults = DEFAULT_SURVEYS.filter(s => !deletedIds.includes(s.id));
    return [...cachedSurveys, ...defaults];
}

function getCurrentFilter() {
    const active = document.querySelector('.filter-btn.active');
    return active ? active.dataset.filter : 'all';
}

// ========== DOM READY ==========
document.addEventListener('DOMContentLoaded', () => {
    // --- Loading Screen Helper ---
    const loadingScreen = document.getElementById('loading-screen');
    const hideLoading = () => {
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            document.body.style.overflow = '';
        }
    };

    // ロード画面の自動解除（安全装置）
    setTimeout(hideLoading, 1000);

    // --- Top Bar Time ---
    function updateTime() {
        const now = new Date();
        const opts = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit' };
        document.getElementById('top-bar-time').textContent = now.toLocaleDateString('ja-JP', opts);
    }
    updateTime();
    setInterval(updateTime, 30000);

    // --- Lunch Today Highlight ---
    const today = new Date().getDay(); // 0=Sun, 1=Mon ... 6=Sat
    document.querySelectorAll('.lunch-card').forEach(card => {
        const day = parseInt(card.dataset.day);
        if (day === today && today >= 1 && today <= 5) {
            card.classList.add('today');
            const dayEl = card.querySelector('.lunch-day');
            if (dayEl && !dayEl.querySelector('.today-badge')) {
                dayEl.innerHTML += '<span class="today-badge">TODAY</span>';
            }
        }
    });

    // --- Navigation ---
    const nav = document.getElementById('main-nav');
    const backToTop = document.getElementById('back-to-top');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
        if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 400);

        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 120) current = s.id;
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });

    navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });

    // Ticker logic will be handled dynamically in renderTicker

    // --- Admin Authentication ---
    const adminBtn = document.getElementById('admin-btn');
    const passwordModal = document.getElementById('password-modal');
    const passwordInput = document.getElementById('password-input');
    const passwordSubmit = document.getElementById('password-submit');
    const passwordError = document.getElementById('password-error');

    function isAdmin() {
        return sessionStorage.getItem('hesmtnews_admin') === 'true';
    }

    function setAdminMode(active) {
        if (active) {
            sessionStorage.setItem('hesmtnews_admin', 'true');
            document.body.classList.add('admin-mode');
            adminBtn.classList.add('authed');
            adminBtn.textContent = '🔓 管理者モード';
        } else {
            sessionStorage.removeItem('hesmtnews_admin');
            document.body.classList.remove('admin-mode');
            adminBtn.classList.remove('authed');
            adminBtn.textContent = '🔒 管理者';
        }
    }

    // Restore session
    if (isAdmin()) setAdminMode(true);

    adminBtn.addEventListener('click', () => {
        if (isAdmin()) {
            setAdminMode(false);
        } else {
            openModal(passwordModal);
            passwordInput.value = '';
            passwordError.classList.remove('show');
            setTimeout(() => passwordInput.focus(), 200);
        }
    });

    passwordSubmit.addEventListener('click', doLogin);
    passwordInput.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });

    function doLogin() {
        if (passwordInput.value === ADMIN_PASSWORD) {
            setAdminMode(true);
            closeModal(passwordModal);
        } else {
            passwordError.classList.add('show');
            passwordInput.classList.add('shake');
            setTimeout(() => passwordInput.classList.remove('shake'), 500);
        }
    }

    // --- Modal System ---
    function openModal(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        // TTS停止
        if (window.speechSynthesis) window.speechSynthesis.cancel();
    }

    // Close modals
    document.querySelectorAll('.modal-overlay, .modal-close').forEach(el => {
        el.addEventListener('click', () => {
            const modal = el.closest('.modal');
            if (modal) closeModal(modal);
        });
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(m => closeModal(m));
        }
    });

    // --- Render News ---
    const newsGrid = document.getElementById('news-grid');

    window.renderNews = function renderNews(filter = 'all') {
        const _allArticles = getAllArticles();
        const articles = _allArticles;
        const filtered = filter === 'all' ? articles : articles.filter(a => a.category === filter);
        newsGrid.innerHTML = '';

        if (!window.attachCardTTS) {
            window.attachCardTTS = function(btn, article) {
                btn.addEventListener('click', e => {
                    e.stopPropagation();
                    if (window.speechSynthesis.speaking) {
                        window.speechSynthesis.cancel();
                        if (btn.classList.contains('speaking')) {
                            btn.classList.remove('speaking');
                            btn.textContent = '読み上げる';
                            return;
                        }
                        // Reset all other card TTS buttons
                        document.querySelectorAll('.card-tts-btn').forEach(b => {
                            b.classList.remove('speaking');
                            b.textContent = '読み上げる';
                        });
                    }

                    const text = `${article.title}。本文。${article.body}`;
                    const uttr = new SpeechSynthesisUtterance(text);
                    uttr.lang = 'ja-JP';
                    uttr.rate = 1.1;
                    uttr.onend = () => {
                        btn.classList.remove('speaking');
                        btn.textContent = '読み上げる';
                    };
                    window.speechSynthesis.speak(uttr);
                    btn.classList.add('speaking');
                    btn.textContent = '停止';
                });
            };
        }
        
        if (typeof renderHero === 'function') renderHero(articles);
        if (typeof renderTicker === 'function') renderTicker(articles);
        if (typeof renderRanking === 'function') renderRanking(articles);

        if (filtered.length === 0) {
            newsGrid.innerHTML = '<div class="news-empty"><div class="empty-icon">📭</div><p>記事がまだありません</p></div>';
            return;
        }

        filtered.forEach(article => {
            const card = document.createElement('article');
            card.className = 'news-card fade-in visible';
            card.dataset.category = article.category;
            const stats = cachedStats[article.id] || { views: 0, likes: 0 };
            const isDefault = article.id && article.id.startsWith('default-');
            const cardImageContent = article.imageUrl 
                ? `<img src="${article.imageUrl}" alt="${article.title}" style="width:100%; height:100%; object-fit:cover;">`
                : `<span class="emoji-icon">${article.emoji}</span>`;
            card.innerHTML = `
                <div class="card-image" style="position:relative;">
                    ${cardImageContent}
                    <button class="card-tts-btn" title="記事を読み上げる">読み上げる</button>
                    <button class="card-delete-btn" data-id="${article.id}" title="削除">×</button>
                </div>
                <div class="card-content">
                    <div class="article-meta">
                        <span class="article-category ${CAT_CLASSES[article.category]}">${CAT_LABELS[article.category]}</span>
                        <time class="article-date">${article.date}</time>
                    </div>
                    <h3 class="card-title">${article.title}</h3>
                    <p class="card-excerpt">${article.excerpt}</p>
                    <div class="card-stats">
                        <span class="stat-item" title="閲覧数"><span class="stat-icon">👁️</span>${stats.views || 0}</span>
                        <span class="stat-item" title="いいね数"><span class="stat-icon">❤️</span>${stats.likes || 0}</span>
                    </div>
                </div>
            `;

            card.addEventListener('click', e => {
                if (e.target.closest('.card-delete-btn') || e.target.closest('.card-tts-btn')) return;
                showArticle(article);
            });

            const ttsBtn = card.querySelector('.card-tts-btn');
            if (ttsBtn) window.attachCardTTS(ttsBtn, article);

            // Delete handler
            const delBtn = card.querySelector('.card-delete-btn');
            if (delBtn) {
                delBtn.addEventListener('click', async e => {
                    e.stopPropagation();
                    if (confirm('この記事を削除しますか？')) {
                        if (isDefault) {
                            // デフォルト記事はFirebaseの削除フラグに追加
                            await db.ref('deleted_defaults/' + article.id).set(true);
                        } else {
                            // カスタム記事はFirebaseから直接削除
                            await db.ref('articles/' + article.id).remove();
                        }
                    }
                });
            }

            newsGrid.appendChild(card);
        });
    };

    function showArticle(article) {
        const modal = document.getElementById('article-modal');
        document.getElementById('modal-article-cat').textContent = CAT_LABELS[article.category];
        document.getElementById('modal-article-cat').className = `article-category ${CAT_CLASSES[article.category]}`;
        document.getElementById('modal-article-date').textContent = article.date;
        document.getElementById('modal-article-title').textContent = article.title;
        
        // Increment views (once per session per article)
        if (!viewedInSession.has(article.id)) {
            viewedInSession.add(article.id);
            db.ref('article_stats/' + article.id + '/views').transaction(current => (current || 0) + 1);
        }

        // --- Stats Logic ---
        const updateModalStats = (snapshot) => {
            const stats = snapshot ? snapshot.val() : (cachedStats[article.id] || { views: 0, likes: 0 });
            document.getElementById('modal-view-count').textContent = stats?.views || 0;
            document.getElementById('modal-like-count').textContent = stats?.likes || 0;
            
            const likeBtn = document.getElementById('article-like-btn');
            const likedArticles = JSON.parse(localStorage.getItem('hesmtnews_liked') || '{}');
            if (likedArticles[article.id]) {
                likeBtn.classList.add('active');
                likeBtn.querySelector('.like-text').textContent = 'いいね済み';
            } else {
                likeBtn.classList.remove('active');
                likeBtn.querySelector('.like-text').textContent = 'いいね！';
            }
        };

        const likeBtn = document.getElementById('article-like-btn');
        const newLikeBtn = likeBtn.cloneNode(true);
        likeBtn.parentNode.replaceChild(newLikeBtn, likeBtn);
        
        newLikeBtn.addEventListener('click', () => {
            const likedArticles = JSON.parse(localStorage.getItem('hesmtnews_liked') || '{}');
            if (!likedArticles[article.id]) {
                likedArticles[article.id] = true;
                localStorage.setItem('hesmtnews_liked', JSON.stringify(likedArticles));
                db.ref('article_stats/' + article.id + '/likes').transaction(current => (current || 0) + 1);
            }
        });

        // --- Comments Logic ---
        const commentList = document.getElementById('comment-list');
        const commentCountBadge = document.getElementById('comment-count-badge');
        const nameInput = document.getElementById('comment-name-input');
        const textInput = document.getElementById('comment-text-input');
        const submitBtn = document.getElementById('comment-submit');

        // Reset form
        nameInput.value = localStorage.getItem('hesmtnews_user_name') || '';
        textInput.value = '';

        const updateComments = (snapshot) => {
            const commentsData = snapshot.val();
            commentList.innerHTML = '';
            
            if (!commentsData) {
                commentList.innerHTML = '<p class="comment-empty">コメントはまだありません</p>';
                commentCountBadge.textContent = '0';
                return;
            }

            const comments = Object.entries(commentsData).map(([id, data]) => ({ id, ...data }));
            comments.sort((a, b) => b.timestamp - a.timestamp); // Newest first
            commentCountBadge.textContent = comments.length;

            comments.forEach(comment => {
                const date = new Date(comment.timestamp);
                const dateStr = `${date.getMonth()+1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
                
                const item = document.createElement('div');
                item.className = 'comment-item fade-in';
                item.innerHTML = `
                    <div class="comment-header">
                        <span class="comment-name">${comment.name || '匿名'}</span>
                        <span class="comment-date">${dateStr}</span>
                    </div>
                    <div class="comment-text">${comment.text}</div>
                    <button class="comment-del-btn" data-id="${comment.id}">削除</button>
                `;

                // Admin Delete
                item.querySelector('.comment-del-btn').addEventListener('click', async () => {
                    if (confirm('このコメントを削除しますか？')) {
                        await db.ref(`article_comments/${article.id}/${comment.id}`).remove();
                    }
                });

                commentList.appendChild(item);
            });
        };

        const handleCommentSubmit = async () => {
            const name = nameInput.value.trim() || '匿名';
            const text = textInput.value.trim();
            if (!text) return;

            submitBtn.disabled = true;
            submitBtn.textContent = '送信中...';

            localStorage.setItem('hesmtnews_user_name', nameInput.value.trim());

            try {
                const newCommentRef = db.ref(`article_comments/${article.id}`).push();
                await newCommentRef.set({
                    name: name,
                    text: text,
                    timestamp: firebase.database.ServerValue.TIMESTAMP
                });
                textInput.value = '';
            } catch (err) {
                console.error("Comment failed", err);
                alert("送信に失敗しました");
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = '送信する';
            }
        };

        // Re-bind submit button
        const newSubmitBtn = submitBtn.cloneNode(true);
        submitBtn.parentNode.replaceChild(newSubmitBtn, submitBtn);
        newSubmitBtn.addEventListener('click', handleCommentSubmit);

        let bodyHtml = '';
        if (article.imageUrl) {
            bodyHtml += `<img src="${article.imageUrl}" alt="${article.title}" style="max-height:300px; width:100%; object-fit:cover; border-radius:var(--radius-sm); margin-bottom:1.5rem; display:block;">`;
        }
        bodyHtml += article.body.split('\n').filter(p => p.trim()).map(p => `<p>${p}</p>`).join('');
        document.getElementById('modal-article-body').innerHTML = bodyHtml;
        
        // Listeners
        const statsRef = db.ref('article_stats/' + article.id);
        const commentsRef = db.ref('article_comments/' + article.id);
        
        statsRef.on('value', updateModalStats);
        commentsRef.on('value', updateComments);

        openModal(modal);

        const cleanup = () => {
            statsRef.off('value', updateModalStats);
            commentsRef.off('value', updateComments);
            if (window.speechSynthesis) window.speechSynthesis.cancel();
            document.querySelector('.modal-overlay').removeEventListener('click', cleanup);
            document.querySelector('.modal-close').removeEventListener('click', cleanup);
        };
        document.querySelector('.modal-overlay').addEventListener('click', cleanup);
        document.querySelector('.modal-close').addEventListener('click', cleanup);

        // --- TTS Logic ---
        const ttsBtn = document.getElementById('article-tts-btn');
        ttsBtn.onclick = () => {
            if (window.speechSynthesis.speaking) {
                window.speechSynthesis.cancel();
                ttsBtn.classList.remove('speaking');
                ttsBtn.querySelector('.tts-text').textContent = '読み上げる';
            } else {
                const text = `${article.title}。本文。${article.body}`;
                const uttr = new SpeechSynthesisUtterance(text);
                uttr.lang = 'ja-JP';
                uttr.rate = 1.1;
                uttr.onend = () => {
                    ttsBtn.classList.remove('speaking');
                    ttsBtn.querySelector('.tts-text').textContent = '読み上げる';
                };
                window.speechSynthesis.speak(uttr);
                ttsBtn.classList.add('speaking');
                ttsBtn.querySelector('.tts-text').textContent = '停止する';
            }
        };

        // --- Edit Button Logic ---
        const editBtn = document.getElementById('article-edit-btn');
        const newEditBtn = editBtn.cloneNode(true);
        editBtn.parentNode.replaceChild(newEditBtn, editBtn);
        newEditBtn.addEventListener('click', () => {
            closeModal(modal);
            openArticleEditor(article);
        });
    }
    
    window.renderHero = function renderHero(articles) {
        const heroInner = document.getElementById('hero-inner');
        if (!heroInner) return;
        
        // Use custom articles first, then fallback to defaults
        let featured = articles.find(a => !a.id.startsWith('default-')) || articles[0];
        let nonFeatured = [];
        
        if (!featured && articles.length > 0) {
           featured = articles[0];
        }
        
        if (!featured) {
           heroInner.innerHTML = '<div style="text-align:center; padding: 4rem; width: 100%; color: var(--text-muted);">ニュースがありません</div>';
           return;
        }
        
        nonFeatured = articles.filter(a => a.id !== featured.id).slice(0, 3);

        let sidebarHTML = '';
        nonFeatured.forEach((a) => {
            const isDefault = a.id && a.id.startsWith('default-');
            const stats = cachedStats[a.id] || { views: 0, likes: 0 };
            sidebarHTML += `
                <div class="hero-side-card" data-id="${a.id}">
                    <button class="card-tts-btn" title="記事を読み上げる">読み上げる</button>
                    <span class="hero-category ${CAT_CLASSES[a.category]} article-category">${CAT_LABELS[a.category]}</span>
                    <h3>${a.title}</h3>
                    <div class="hero-meta">
                        <span>${a.date}</span>
                        <span class="stat-item"><span class="stat-icon">👁️</span>${stats.views || 0}</span>
                        <span class="stat-item"><span class="stat-icon">❤️</span>${stats.likes || 0}</span>
                    </div>
                    <button class="card-delete-btn hero-del-btn" data-id="${a.id}" data-default="${isDefault}" title="削除">×</button>
                </div>
            `;
        });

        const featIsDefault = featured.id && featured.id.startsWith('default-');
        const mainImage = featured.imageUrl ? `<img src="${featured.imageUrl}" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover;">` : `<span>${featured.emoji || '📰'}</span>`;
        
        const featStats = cachedStats[featured.id] || { views: 0, likes: 0 };
        heroInner.innerHTML = `
            <div class="hero-main" id="hero-main" data-id="${featured.id}">
                <div class="hero-main-bg">${mainImage}</div>
                <button class="card-tts-btn" title="記事を読み上げる">読み上げる</button>
                <div class="hero-main-content">
                    <span class="hero-category ${CAT_CLASSES[featured.category]} article-category">${CAT_LABELS[featured.category]}</span>
                    <h1 class="hero-title">${featured.title}</h1>
                    <p class="hero-excerpt">${featured.excerpt}</p>
                    <div class="hero-meta">
                        <span>${featured.date}</span>
                        <span>·</span>
                        <span>HESMTNEWS係</span>
                        <div class="article-stats">
                            <span class="stat-item"><span class="stat-icon">👁️</span>${featStats.views || 0}</span>
                            <span class="stat-item"><span class="stat-icon">❤️</span>${featStats.likes || 0}</span>
                        </div>
                    </div>
                </div>
                <button class="card-delete-btn hero-del-btn" data-id="${featured.id}" data-default="${featIsDefault}" title="削除">×</button>
            </div>
            <div class="hero-sidebar">
                ${sidebarHTML}
            </div>
        `;

        // Bind events
        document.getElementById('hero-main').addEventListener('click', (e) => {
            if (e.target.closest('.hero-del-btn') || e.target.closest('.card-tts-btn')) return;
            showArticle(featured);
        });

        const mainTtsBtn = heroInner.querySelector('.hero-main .card-tts-btn');
        if (mainTtsBtn) window.attachCardTTS(mainTtsBtn, featured);

        heroInner.querySelectorAll('.hero-side-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.hero-del-btn') || e.target.closest('.card-tts-btn')) return;
                const id = card.dataset.id;
                const article = articles.find(a => a.id === id);
                if (article) showArticle(article);
            });

            const btn = card.querySelector('.card-tts-btn');
            const id = card.dataset.id;
            const article = articles.find(a => a.id === id);
            if (btn && article) window.attachCardTTS(btn, article);
        });

        // Delete buttons
        heroInner.querySelectorAll('.hero-del-btn').forEach(btn => {
            btn.addEventListener('click', async e => {
                e.stopPropagation();
                const id = btn.dataset.id;
                const isDefault = btn.dataset.default === 'true';
                if (confirm('この記事を削除しますか？')) {
                    if (isDefault) {
                        await db.ref('deleted_defaults/' + id).set(true);
                    } else {
                        await db.ref('articles/' + id).remove();
                    }
                }
            });
        });
    };
    
    window.renderTicker = function renderTicker(articles) {
        const tickerContent = document.getElementById('ticker-content');
        if (!tickerContent) return;
        
        let html = '';
        const recent = articles.slice(0, 5);
        if (recent.length > 0) {
            recent.forEach(a => {
                html += `<span class="ticker-item">${a.emoji || '📢'} ${a.title}</span>`;
            });
        } else {
            html = '<span class="ticker-item">📢 ニュースはありません</span>';
        }
        
        // Create duplicate content inside the ticker to allow seamless scrolling
        tickerContent.innerHTML = html;
        
        // Remove old clones
        const track = document.getElementById('ticker-track');
        track.querySelectorAll('.ticker-clone').forEach(el => el.remove());
        
        // Add new clone for seamless marquee effect
        const clone = tickerContent.cloneNode(true);
        clone.id = '';
        clone.classList.add('ticker-clone');
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
    };

    window.renderRanking = function renderRanking(articles) {
        const rankingGrid = document.getElementById('ranking-grid');
        if (!rankingGrid) return;

        // 全記事を閲覧数（views）でソート。同数の場合は日付が新しいもの。
        const sorted = [...articles].sort((a, b) => {
            const statsA = cachedStats[a.id] || { views: 0 };
            const statsB = cachedStats[b.id] || { views: 0 };
            if (statsB.views !== statsA.views) {
                return statsB.views - statsA.views;
            }
            // IDや日付でフォールバック（ここでは簡易的にIDの逆順）
            return b.id.localeCompare(a.id);
        });

        // 上位3件を抽出
        const top3 = sorted.slice(0, 3);
        rankingGrid.innerHTML = '';

        if (top3.length === 0) {
            rankingGrid.innerHTML = '<p style="text-align:center; grid-column: 1/-1; color: var(--text-muted); padding: 2rem;">ランキングデータがありません</p>';
            return;
        }

        top3.forEach((article, index) => {
            const rank = index + 1;
            const stats = cachedStats[article.id] || { views: 0, likes: 0 };
            const card = document.createElement('div');
            card.className = 'ranking-card fade-in visible';
            card.innerHTML = `
                <div class="rank-badge rank-${rank}">${rank}</div>
                <div class="ranking-info">
                    <h3 class="ranking-title">${article.title}</h3>
                    <div class="ranking-meta">
                        <span class="article-category ${CAT_CLASSES[article.category]}">${CAT_LABELS[article.category]}</span>
                        <span class="stat-item"><span class="stat-icon">👁️</span>${stats.views || 0} PV</span>
                        <span class="stat-item"><span class="stat-icon">❤️</span>${stats.likes || 0}</span>
                    </div>
                </div>
            `;

            card.addEventListener('click', () => showArticle(article));
            rankingGrid.appendChild(card);
        });
    };


    // News filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderNews(btn.dataset.filter);
        });
    });

    // --- Article Post / Edit ---
    let editingArticleId = null; // 編集中の記事ID

    // 新規投稿モードでフォームをリセットして開く
    document.getElementById('add-article-btn').addEventListener('click', () => {
        editingArticleId = null;
        document.getElementById('article-edit-id').value = '';
        document.getElementById('article-modal-title').textContent = '記事を投稿する';
        document.getElementById('article-submit').textContent = '記事を投稿する';
        document.getElementById('article-title-input').value = '';
        document.getElementById('article-body-input').value = '';
        document.getElementById('article-cat-input').value = 'event';
        document.querySelectorAll('.emoji-pick').forEach(b => b.classList.remove('selected'));
        document.querySelector('.emoji-pick[data-emoji="\ud83d\udcf0"]')?.classList.add('selected');
        if (photoInput) photoInput.value = '';
        if (previewContainer) previewContainer.style.display = 'none';
        pendingCompressedBlob = null;
        openModal(document.getElementById('article-post-modal'));
    });

    // 編集モードでフォームをプリフィルして開く
    window.openArticleEditor = function openArticleEditor(article) {
        editingArticleId = article.id;
        document.getElementById('article-edit-id').value = article.id;
        document.getElementById('article-modal-title').textContent = '記事を編集する';
        document.getElementById('article-submit').textContent = '変更を保存する';
        document.getElementById('article-title-input').value = article.title || '';
        document.getElementById('article-body-input').value = article.body || '';
        document.getElementById('article-cat-input').value = article.category || 'event';
        
        // 絵文字選択
        document.querySelectorAll('.emoji-pick').forEach(b => b.classList.remove('selected'));
        const emojiBtn = document.querySelector(`.emoji-pick[data-emoji="${article.emoji}"]`);
        if (emojiBtn) emojiBtn.classList.add('selected');
        else document.querySelector('.emoji-pick')?.classList.add('selected');

        // 写真プレビュー（既存の写真がある場合）
        if (article.imageUrl) {
            if (previewContainer) {
                previewContainer.style.display = 'block';
                document.getElementById('photo-preview').src = article.imageUrl;
            }
        } else {
            if (previewContainer) previewContainer.style.display = 'none';
        }
        if (photoInput) photoInput.value = '';
        pendingCompressedBlob = null;

        openModal(document.getElementById('article-post-modal'));
    };

    let pendingCompressedBlob = null;
    let isCompressing = false;

    /**
     * 画像を圧縮・リサイズするユーティリティ (Object URLを使用して高速化)
     * @param {File} file オリジナルのファイル
     * @param {number} maxWidth 最大横幅
     * @param {number} quality JPEG品質 (0.6は読み込み速度と画質のバランスが良い)
     * @returns {Promise<Blob>} 圧縮されたBlob
     */
    async function compressImage(file, maxWidth = 800, quality = 0.5) {
        return new Promise((resolve, reject) => {
            const objectUrl = URL.createObjectURL(file);
            const img = new Image();
            img.onload = () => {
                URL.revokeObjectURL(objectUrl);
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                // さらなる高速化のため、リサイズの上限を800pxに設定
                if (width > maxWidth) {
                    height = (maxWidth / width) * height;
                    width = maxWidth;
                }

                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';
                ctx.drawImage(img, 0, 0, width, height);

                canvas.toBlob((blob) => {
                    if (blob) {
                        resolve(blob);
                    } else {
                        reject(new Error('Blob generation failed'));
                    }
                }, 'image/jpeg', quality);
            };
            img.onerror = (err) => {
                URL.revokeObjectURL(objectUrl);
                console.warn('Image loading failed (possibly unsupported format). Falling back to original file.', err);
                resolve(file); 
            };
            img.src = objectUrl;
        });
    }

    /**
     * ファイル名から正しい拡張子を取得する
     */
    function getExtension(file) {
        const name = file.name || "";
        const ext = name.split('.').pop().toLowerCase();
        // 推測を強化
        if (file.type === 'image/jpeg') return 'jpg';
        if (file.type === 'image/png') return 'png';
        if (file.type === 'image/gif') return 'gif';
        if (file.type === 'image/webp') return 'webp';
        if (file.type === 'image/heic' || file.type === 'image/heif') return 'heic';
        
        return ext || 'jpg';
    }

    // 写真選択時に即座に圧縮を開始する (バックグラウンド処理)
    const photoInput = document.getElementById('article-photo-input');
    const previewContainer = document.getElementById('photo-preview-container');
    const previewImg = document.getElementById('photo-preview');
    const progressEl = document.getElementById('upload-progress');


    
    // 写真選択時に即座に圧縮を開始する (バックグラウンド処理)
    if (photoInput) {
        photoInput.addEventListener('change', async () => {
            if (photoInput.files.length === 0) return;

        const file = photoInput.files[0];
        // iOS/iPadOSの仕様に対応するため、フィルタリングを無効化

        isCompressing = true;
        pendingCompressedBlob = null;
        if (progressEl) {
            progressEl.style.display = 'block';
            progressEl.textContent = '写真を処理中...';
        }
        if (previewContainer) previewContainer.style.display = 'none';

        try {
            pendingCompressedBlob = await compressImage(file);
            
            // プレビュー表示
            if (previewImg && previewContainer) {
                const previewUrl = URL.createObjectURL(pendingCompressedBlob);
                previewImg.onload = () => URL.revokeObjectURL(previewUrl);
                previewImg.src = previewUrl;
                previewContainer.style.display = 'block';
            }
            if (progressEl) progressEl.innerHTML = '<span style="color:#4caf50;">写真を最適化しました ✅ (準備完了)</span>';
        } catch (err) {
            console.error("Compression error", err);
            if (progressEl) progressEl.textContent = '写真の処理に失敗しました';
        } finally {
            isCompressing = false;
        }
    });
    }

    // Emoji picker
    document.querySelectorAll('.emoji-pick').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.emoji-pick').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
    });

    document.getElementById('article-submit').addEventListener('click', async () => {
        const title = document.getElementById('article-title-input').value.trim();
        const category = document.getElementById('article-cat-input').value;
        const emoji = document.querySelector('.emoji-pick.selected')?.dataset.emoji || '📰';
        const body = document.getElementById('article-body-input').value.trim();
        const photoInput = document.getElementById('article-photo-input');
        const progressEl = document.getElementById('upload-progress');

        if (!title || !body) { alert('タイトルと本文を入力してください'); return; }

        const submitBtn = document.getElementById('article-submit');
        submitBtn.disabled = true;

        const isEditing = !!editingArticleId;
        const articleId = isEditing ? editingArticleId : 'custom-' + Date.now();

        const now = new Date();
        const dateStr = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
        
        // 既存の記事データを取得（編集時）
        let existingArticle = null;
        if (isEditing) {
            existingArticle = cachedArticles.find(a => a.id === articleId) ||
                              getAllArticles().find(a => a.id === articleId);
        }

        const tempArticle = {
            id: articleId, title, category, emoji,
            excerpt: body.substring(0, 80) + (body.length > 80 ? '...' : ''),
            body, 
            date: isEditing && existingArticle ? existingArticle.date : dateStr, 
            featured: false,
            imageUrl: isEditing && existingArticle ? existingArticle.imageUrl : null,
            isOptimistic: true
        };

        // 写真プレビューがあれば一時的に使用
        if (pendingCompressedBlob) {
            tempArticle.imageUrl = URL.createObjectURL(pendingCompressedBlob);
        }

        // 即座にモーダルを閉じてリストに追加/更新
        closeModal(document.getElementById('article-post-modal'));
        if (isEditing) {
            cachedArticles = cachedArticles.map(a => a.id === articleId ? tempArticle : a);
        } else {
            cachedArticles = [tempArticle, ...cachedArticles];
        }
        renderNews(getCurrentFilter());

        // 非同期でサーバー処理を開始
        (async () => {
            try {
                let imageUrl = null;
                if (photoInput && photoInput.files.length > 0) {
                    let fileToUpload = pendingCompressedBlob;
                    if (!fileToUpload && isCompressing) {
                        while (isCompressing) await new Promise(r => setTimeout(r, 100));
                        fileToUpload = pendingCompressedBlob;
                    }
                    if (!fileToUpload) fileToUpload = photoInput.files[0];

                    const path = `articles/${articleId}/${Date.now()}.jpg`;
                    imageUrl = await uploadFileWithProgress(path, fileToUpload, (pct) => {
                        if (DEBUG) console.log(`Background upload: ${pct}%`);
                    });
                } else if (isEditing && existingArticle && existingArticle.imageUrl) {
                    // 編集だが写真の再アップロードなし→既存URLをそのまま使用
                    imageUrl = existingArticle.imageUrl;
                }

                const finalArticle = { ...tempArticle, imageUrl, isOptimistic: false };
                delete finalArticle.isOptimistic;

                // Firebaseに保存
                await db.ref('articles/' + articleId).set(finalArticle);
                if (DEBUG) console.log(isEditing ? "Article updated." : "Article created.");
                
                // 非同期URLを解放
                if (tempArticle.imageUrl && tempArticle.imageUrl.startsWith('blob:')) {
                    URL.revokeObjectURL(tempArticle.imageUrl);
                }
            } catch (err) {
                console.error("Async save error", err);
                // 失敗した場合はエラー通知などを出す
                alert("記事の保存に失敗しました。ページを再読み込みしてください。");
                // 失敗した場合はリストから削除
                cachedArticles = cachedArticles.filter(a => a.id !== articleId);
                renderNews(getCurrentFilter());
            } finally {
                submitBtn.disabled = false;
                pendingCompressedBlob = null;
                editingArticleId = null;
            }
        })();

        // フォームのリセット
        document.getElementById('article-title-input').value = '';
        document.getElementById('article-body-input').value = '';
        if (photoInput) photoInput.value = '';
        if (previewContainer) previewContainer.style.display = 'none';
        pendingCompressedBlob = null;
    });

    // --- Render Lunch ---
    window.renderLunch = function renderLunch() {
        const lunchData = window.cachedLunch || DEFAULT_LUNCH;
        const grid = document.getElementById('lunch-grid');
        if (!grid) return;
        
        const today = new Date().getDay();
        
        let html = '';
        lunchData.forEach((l, i) => {
            const isToday = (i + 1) === today && today >= 1 && today <= 5;
            const todayHtml = isToday ? '<span class="today-badge">TODAY</span>' : '';
            const imageHtml = l.imageUrl ? `<img src="${l.imageUrl}" class="lunch-image" alt="${l.menu}">` : '';
            html += `
                <div class="lunch-card ${isToday ? 'today' : ''}" data-day="${i + 1}">
                    ${imageHtml}
                    <div class="lunch-day">${l.day}${todayHtml}</div>
                    <div class="lunch-emoji">${l.emoji}</div>
                    <h3 class="lunch-menu">${l.menu}</h3>
                    <ul class="lunch-items">${l.items.split(',').map(item => `<li>${item.trim()}</li>`).join('')}</ul>
                </div>
            `;
        });
        grid.innerHTML = html;
        
        // Populate edit modal
        const inputsContainer = document.getElementById('lunch-inputs-container');
        if (inputsContainer) {
            inputsContainer.innerHTML = lunchData.map((l, i) => `
                <div class="form-group" style="border-bottom:1px solid var(--border); padding-bottom:1.5rem; margin-bottom:1.5rem;">
                    <h4 style="margin-bottom:1rem; color:var(--nhk-red-light);">${l.day}</h4>
                    <div style="display:flex; gap:1rem; align-items:flex-start;">
                        <div style="flex:1;">
                            <label style="font-size:0.7rem; color:var(--text-muted);">献立名</label>
                            <input type="text" id="lunch-menu-${i}" placeholder="メイン料理" value="${l.menu}" style="margin-bottom:0.75rem;">
                            <label style="font-size:0.7rem; color:var(--text-muted);">詳細アイテム (カンマ区切り)</label>
                            <input type="text" id="lunch-items-${i}" placeholder="献立カンマ区切り (例: ご飯, 豚汁)" value="${l.items}">
                        </div>
                        <div style="width:120px; flex-shrink:0;">
                            <label style="font-size:0.7rem; color:var(--text-muted);">写真</label>
                            <div style="position:relative; width:100px; height:100px; background:var(--bg-input); border:1px dashed var(--border); border-radius:var(--radius-sm); overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:0.5rem;">
                                ${l.imageUrl ? `<img src="${l.imageUrl}" style="width:100%; height:100%; object-fit:cover;">` : '<span style="font-size:2rem; opacity:0.1;">📷</span>'}
                                <input type="file" id="lunch-photo-${i}" accept="image/*" capture="environment" style="position:absolute; inset:0; opacity:0; cursor:pointer;" title="写真を変更">
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    };
    
    document.getElementById('edit-lunch-btn')?.addEventListener('click', () => {
        if (!window.cachedLunch) window.cachedLunch = DEFAULT_LUNCH;
        renderLunch();
        openModal(document.getElementById('lunch-edit-modal'));
    });
    
    document.getElementById('lunch-submit')?.addEventListener('click', async () => {
        const submitBtn = document.getElementById('lunch-submit');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = '保存中・アップロード中...';

        const lunchData = window.cachedLunch || DEFAULT_LUNCH;
        
        try {
            const newLunch = await Promise.all(lunchData.map(async (l, i) => {
                const menu = document.getElementById(`lunch-menu-${i}`).value.trim();
                const items = document.getElementById(`lunch-items-${i}`).value.trim();
                const fileInput = document.getElementById(`lunch-photo-${i}`);
                let imageUrl = l.imageUrl || '';

                if (fileInput && fileInput.files && fileInput.files.length > 0) {
                    // 写真が新しく選択された場合のみアップロード
                    const file = fileInput.files[0];
                    // iOS/iPadOSの仕様に対応するため、無条件で許可する
                        const compressed = await compressImage(file);
                        const path = `lunch/${i}_${Date.now()}.jpg`;
                        imageUrl = await uploadFileWithProgress(path, compressed, (pct) => {
                            submitBtn.textContent = `アップロード中 (${i+1}日目): ${pct}%`;
                        });
                    
                }

                return {
                    day: l.day,
                    emoji: l.emoji,
                    menu: menu,
                    items: items,
                    imageUrl: imageUrl
                };
            }));

            await db.ref('lunch').set(newLunch);

            closeModal(document.getElementById('lunch-edit-modal'));
        } catch (err) {
            console.error("Lunch save error", err);
            alert("保存に失敗しました");
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });

    // --- Render Members ---
    window.renderMembers = function renderMembers() {
        const memData = window.cachedMembers || DEFAULT_MEMBERS;
        const grid = document.querySelector('.members-grid');
        if (!grid) return;
        
        let html = '';
        memData.forEach((m, i) => {
            html += `
                <div class="member-card">
                    <div class="member-avatar" style="--hue: ${m.hue || 0};"><span>${m.char || m.name.charAt(0)}</span></div>
                    <h3 class="member-name">${m.name}</h3>
                    <p class="member-role">${m.role}</p>
                    <p class="member-desc">${m.desc}</p>
                    <button class="card-delete-btn member-del-btn" data-index="${i}" title="削除" style="position:absolute;top:0.5rem;right:0.5rem;">×</button>
                </div>
            `;
        });
        grid.innerHTML = html;
        
        // Delete button logic
        grid.querySelectorAll('.member-del-btn').forEach(btn => {
            btn.addEventListener('click', async () => {
                if(confirm('メンバーを削除しますか？')){
                    const idx = btn.dataset.index;
                    let current = window.cachedMembers || DEFAULT_MEMBERS;
                    current.splice(idx, 1);
                    await db.ref('members').set(current);
                }
            });
        });
        
        // Populate edit modal (List approach)
        const inputsContainer = document.getElementById('members-inputs-container');
        if (inputsContainer) {
            inputsContainer.innerHTML = memData.map((m, i) => `
                <div class="form-group member-edit-row" data-index="${i}" data-hue="${m.hue || 0}" data-char="${m.char || ''}" style="border-bottom:1px solid var(--border); padding-bottom:1rem; margin-bottom:1rem;">
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem;">
                        <input type="text" class="m-name" placeholder="名前" value="${m.name}">
                        <input type="text" class="m-role" placeholder="役割" value="${m.role}">
                    </div>
                    <textarea class="m-desc" placeholder="紹介文" style="margin-top:0.5rem; min-height:60px;">${m.desc}</textarea>
                </div>
            `).join('');
        }
    };
    
    document.getElementById('edit-members-btn')?.addEventListener('click', () => {
        if (!window.cachedMembers) window.cachedMembers = DEFAULT_MEMBERS;
        renderMembers();
        openModal(document.getElementById('members-edit-modal'));
    });
    
    document.getElementById('add-member-btn')?.addEventListener('click', () => {
        const container = document.getElementById('members-inputs-container');
        const idx = container.children.length;
        const div = document.createElement('div');
        div.className = 'form-group member-edit-row';
        div.dataset.index = idx;
        div.style = 'border-bottom:1px solid var(--border); padding-bottom:1rem; margin-bottom:1rem;';
        div.innerHTML = `
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem;">
                <input type="text" class="m-name" placeholder="名前">
                <input type="text" class="m-role" placeholder="役割">
            </div>
            <textarea class="m-desc" placeholder="紹介文" style="margin-top:0.5rem; min-height:60px;"></textarea>
        `;
        container.prepend(div);
    });
    
    document.getElementById('members-submit')?.addEventListener('click', async () => {
        const memData = window.cachedMembers || DEFAULT_MEMBERS;
        const rows = document.querySelectorAll('.member-edit-row');
        const newMembers = [];
        
        rows.forEach((row) => {
            const name = row.querySelector('.m-name').value.trim();
            if(!name) return; // Skip empty names
            newMembers.push({
                name: name,
                role: row.querySelector('.m-role').value.trim(),
                desc: row.querySelector('.m-desc').value.trim(),
                hue: parseInt(row.dataset.hue) || Math.floor(Math.random() * 360),
                char: row.dataset.char || name.charAt(0)
            });
        });
        
        await db.ref('members').set(newMembers);
        closeModal(document.getElementById('members-edit-modal'));
    });

    // --- Render Schedule ---
    window.renderSchedule = function renderSchedule() {
        const scheduleData = window.cachedSchedule || DEFAULT_SCHEDULE;
        const grid = document.getElementById('schedule-grid');
        if (!grid) return;
        
        let html = '';
        scheduleData.forEach((s, i) => {
            const isActive = s.tag === "今日" ? "active" : "";
            html += `
                <div class="schedule-card ${isActive}">
                    <div class="schedule-date"><span class="schedule-day">${s.day}</span><span class="schedule-month">${s.month}</span></div>
                    <div class="schedule-info"><h3>${s.title}</h3><p>${s.desc}</p></div>
                    <span class="schedule-tag ${s.tagClass}">${s.tag}</span>
                    <button class="card-delete-btn schedule-del-btn" data-index="${i}" title="削除" style="position:absolute;top:0.5rem;right:0.5rem;">×</button>
                </div>
            `;
        });
        grid.innerHTML = html;
        
        // Delete button logic
        grid.querySelectorAll('.schedule-del-btn').forEach(btn => {
            btn.addEventListener('click', async () => {
                if(confirm('予定を削除しますか？')){
                    const idx = btn.dataset.index;
                    let current = window.cachedSchedule || DEFAULT_SCHEDULE;
                    current.splice(idx, 1);
                    await db.ref('schedule').set(current);
                }
            });
        });
        
        // Populate edit modal
        const inputsContainer = document.getElementById('schedule-inputs-container');
        if (inputsContainer) {
            inputsContainer.innerHTML = scheduleData.map((s, i) => `
                <div class="form-group schedule-edit-row" data-index="${i}" style="border-bottom:1px solid var(--border); padding-bottom:1rem; margin-bottom:1rem;">
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem;">
                        <input type="text" class="s-day" placeholder="日 (例: 22)" value="${s.day}">
                        <input type="text" class="s-month" placeholder="月 (例: 4月)" value="${s.month}">
                    </div>
                    <input type="text" class="s-title" placeholder="予定名" value="${s.title}" style="margin-top:0.5rem;">
                    <textarea class="s-desc" placeholder="詳細" style="margin-top:0.5rem;">${s.desc}</textarea>
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem; margin-top:0.5rem;">
                        <input type="text" class="s-tag" placeholder="タグ名 (例: 予定)" value="${s.tag}">
                        <select class="s-tag-class">
                            <option value="tag-upcoming" ${s.tagClass==='tag-upcoming'?'selected':''}>青 (予定)</option>
                            <option value="tag-today" ${s.tagClass==='tag-today'?'selected':''}>赤 (今日)</option>
                            <option value="tag-done" ${s.tagClass==='tag-done'?'selected':''}>グレー (終了)</option>
                            <option value="tag-holiday" ${s.tagClass==='tag-holiday'?'selected':''}>オレンジ (祝日)</option>
                        </select>
                    </div>
                </div>
            `).join('');
        }
    };

    document.getElementById('edit-schedule-btn')?.addEventListener('click', () => {
        if (!window.cachedSchedule) window.cachedSchedule = DEFAULT_SCHEDULE;
        renderSchedule();
        openModal(document.getElementById('schedule-edit-modal'));
    });

    document.getElementById('add-schedule-btn')?.addEventListener('click', () => {
        const container = document.getElementById('schedule-inputs-container');
        const idx = container.children.length;
        const div = document.createElement('div');
        div.className = 'form-group schedule-edit-row';
        div.dataset.index = idx;
        div.style = 'border-bottom:1px solid var(--border); padding-bottom:1rem; margin-bottom:1rem;';
        div.innerHTML = `
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem;">
                <input type="text" class="s-day" placeholder="日 (例: 22)">
                <input type="text" class="s-month" placeholder="月 (例: 4月)">
            </div>
            <input type="text" class="s-title" placeholder="予定名" style="margin-top:0.5rem;">
            <textarea class="s-desc" placeholder="詳細" style="margin-top:0.5rem;"></textarea>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem; margin-top:0.5rem;">
                <input type="text" class="s-tag" placeholder="タグ名 (例: 予定)">
                <select class="s-tag-class">
                    <option value="tag-upcoming">青 (予定)</option>
                    <option value="tag-today">赤 (今日)</option>
                    <option value="tag-done">グレー (終了)</option>
                    <option value="tag-holiday">オレンジ (祝日)</option>
                </select>
            </div>
        `;
        container.prepend(div);
    });

    document.getElementById('schedule-submit')?.addEventListener('click', async () => {
        const schedData = window.cachedSchedule || DEFAULT_SCHEDULE;
        const rows = document.querySelectorAll('.schedule-edit-row');
        const newSched = [];
        
        rows.forEach((row) => {
            const day = row.querySelector('.s-day').value.trim();
            const title = row.querySelector('.s-title').value.trim();
            if(!day || !title) return; // Skip empty
            newSched.push({
                day: day,
                month: row.querySelector('.s-month').value.trim(),
                title: title,
                desc: row.querySelector('.s-desc').value.trim(),
                tag: row.querySelector('.s-tag').value.trim(),
                tagClass: row.querySelector('.s-tag-class').value
            });
        });
        
        await db.ref('schedule').set(newSched);
        closeModal(document.getElementById('schedule-edit-modal'));
    });

    // --- Render Surveys ---
    const surveyList = document.getElementById('survey-list');

    window.renderSurveys = function renderSurveys() {
        const surveys = getAllSurveys();
        surveyList.innerHTML = '';

        if (surveys.length === 0) {
            surveyList.innerHTML = '<div class="survey-empty"><div class="empty-icon">📊</div><p>アンケートはまだありません<br>管理者がアンケートを作成できます</p></div>';
            return;
        }

        surveys.forEach(survey => {
            const totalVotes = survey.votes.reduce((a, b) => a + b, 0);
            const hasVoted = localStorage.getItem('hesmtnews_voted_' + survey.id) === 'true';

            const card = document.createElement('div');
            card.className = 'survey-card fade-in visible';
            card.innerHTML = `
                <button class="card-delete-btn" data-id="${survey.id}" title="削除" style="position:absolute;top:0.5rem;right:0.5rem;">×</button>
                <div class="survey-question">${survey.question}</div>
                <div class="survey-options">
                    ${survey.options.map((opt, i) => {
                        const pct = totalVotes > 0 ? Math.round(survey.votes[i] / totalVotes * 100) : 0;
                        return `
                            <div class="survey-option ${hasVoted ? 'voted' : ''} ${hasVoted && localStorage.getItem('hesmtnews_vote_choice_' + survey.id) === String(i) ? 'selected' : ''}"
                                 data-survey-id="${survey.id}" data-option-index="${i}">
                                <div class="survey-option-bar" style="width: ${hasVoted ? pct : 0}%"></div>
                                <div class="survey-option-content">
                                    <span>${opt}</span>
                                    <span class="vote-percent">${pct}%</span>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
                <div class="survey-footer">
                    <span>合計 ${totalVotes} 票</span>
                    <span>${survey.createdAt || ''}</span>
                </div>
            `;

            // Delete handler
            const delBtn = card.querySelector('.card-delete-btn');
            delBtn.addEventListener('click', async () => {
                if (confirm('このアンケートを削除しますか？')) {
                    if (survey.id.startsWith('default-')) {
                        await db.ref('deleted_default_surveys/' + survey.id).set(true);
                    } else {
                        await db.ref('surveys/' + survey.id).remove();
                    }
                }
            });

            // Vote handlers
            if (!hasVoted) {
                card.querySelectorAll('.survey-option').forEach(opt => {
                    opt.addEventListener('click', () => {
                        const surveyId = opt.dataset.surveyId;
                        const optIdx = parseInt(opt.dataset.optionIndex);
                        voteSurvey(surveyId, optIdx);
                    });
                });
            }

            surveyList.appendChild(card);
        });
    };

    function voteSurvey(surveyId, optionIndex) {
        const isDefault = surveyId.startsWith('default-');

        if (isDefault) {
            // デフォルトアンケートの投票はFirebaseにコピーしてから投票
            const defaultSurvey = DEFAULT_SURVEYS.find(s => s.id === surveyId);
            if (defaultSurvey) {
                // Firebaseに投票数を直接インクリメント
                const voteRef = db.ref('default_survey_votes/' + surveyId + '/' + optionIndex);
                voteRef.transaction(currentVal => (currentVal || 0) + 1);
            }
        } else {
            // カスタムアンケートの投票
            const voteRef = db.ref('surveys/' + surveyId + '/votes/' + optionIndex);
            voteRef.transaction(currentVal => (currentVal || 0) + 1);
        }

        localStorage.setItem('hesmtnews_voted_' + surveyId, 'true');
        localStorage.setItem('hesmtnews_vote_choice_' + surveyId, String(optionIndex));

        // デフォルトアンケートの投票数も同期監視
        if (isDefault) {
            // 一旦ローカルで即時反映（Firebaseからの更新を待たず）
            const survey = DEFAULT_SURVEYS.find(s => s.id === surveyId);
            if (survey) {
                survey.votes[optionIndex]++;
                renderSurveys();
            }
        }
    }

    // デフォルトアンケートの投票数をFirebaseから同期
    db.ref('default_survey_votes').on('value', (snapshot) => {
        const data = snapshot.val();
        if (data) {
            DEFAULT_SURVEYS.forEach(survey => {
                if (data[survey.id]) {
                    const firebaseVotes = data[survey.id];
                    survey.votes = survey.options.map((_, i) => firebaseVotes[i] || 0);
                }
            });
            if (typeof renderSurveys === 'function' && document.getElementById('survey-list')) {
                renderSurveys();
            }
        }
    });

    // Survey create
    document.getElementById('add-survey-btn').addEventListener('click', () => {
        openModal(document.getElementById('survey-create-modal'));
    });

    document.getElementById('add-option-btn').addEventListener('click', () => {
        const container = document.getElementById('survey-options');
        const count = container.children.length + 1;
        const row = document.createElement('div');
        row.className = 'option-row';
        row.innerHTML = `<input type="text" placeholder="選択肢 ${count}"><button class="option-remove" onclick="removeSurveyOption(this)">×</button>`;
        container.prepend(row);
    });

    document.getElementById('survey-submit').addEventListener('click', async () => {
        const question = document.getElementById('survey-question-input').value.trim();
        const optionInputs = document.querySelectorAll('#survey-options .option-row input');
        const options = Array.from(optionInputs).map(i => i.value.trim()).filter(v => v);

        if (!question || options.length < 2) {
            alert('質問と2つ以上の選択肢を入力してください');
            return;
        }

        const now = new Date();
        const dateStr = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
        const newSurvey = {
            id: 'survey-' + Date.now(),
            question, options,
            votes: options.map(() => 0),
            createdAt: dateStr
        };

        // Firebaseに保存
        await db.ref('surveys/' + newSurvey.id).set(newSurvey);

        // Clear form
        document.getElementById('survey-question-input').value = '';
        document.getElementById('survey-options').innerHTML = `
            <div class="option-row"><input type="text" placeholder="選択肢 1"><button class="option-remove" onclick="removeSurveyOption(this)">×</button></div>
            <div class="option-row"><input type="text" placeholder="選択肢 2"><button class="option-remove" onclick="removeSurveyOption(this)">×</button></div>
        `;
        closeModal(document.getElementById('survey-create-modal'));
    });

    // --- Scroll Animations ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });

    function observeElements() {
        document.querySelectorAll('.schedule-card, .lunch-card, .member-card, .about-card, .about-card-main, .gallery-item').forEach((el, i) => {
            if (!el.classList.contains('fade-in')) {
                el.classList.add('fade-in');
                el.style.transitionDelay = `${(i % 8) * 0.06}s`;
                observer.observe(el);
            }
        });
    }

    // ========== WEATHER WIDGET ==========
    async function fetchWeather() {
        try {
            // 港区 (Minato-ku, Tokyo) の緯度経度
            const lat = 35.6581;
            const lon = 139.7414;
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FTokyo&forecast_days=1`;
            
            const res = await fetch(url);
            const data = await res.json();
            
            const temp = Math.round(data.current.temperature_2m);
            const weatherCode = data.current.weather_code;
            const maxTemp = Math.round(data.daily.temperature_2m_max[0]);
            const minTemp = Math.round(data.daily.temperature_2m_min[0]);
            
            // WMO Weather Codeからアイコンと説明に変換
            const weatherInfo = getWeatherInfo(weatherCode);
            
            document.getElementById('weather-icon').textContent = weatherInfo.icon;
            document.getElementById('weather-temp').textContent = `${temp}°C`;
            document.getElementById('weather-desc').innerHTML = `${weatherInfo.desc} <span class="weather-hi-lo"><span class="hi">↑${maxTemp}°</span> <span class="lo">↓${minTemp}°</span></span>`;
            
            if (DEBUG) console.log('Weather data:', data);
        } catch (err) {
            console.error('Weather fetch error:', err);
            document.getElementById('weather-icon').textContent = '⚠️';
            document.getElementById('weather-temp').textContent = '--°C';
            document.getElementById('weather-desc').textContent = '取得失敗';
        }
    }
    
    function getWeatherInfo(code) {
        // WMO Weather interpretation codes
        const map = {
            0:  { icon: '☀️', desc: '快晴' },
            1:  { icon: '🌤️', desc: '晴れ' },
            2:  { icon: '⛅', desc: '曇り時々晴れ' },
            3:  { icon: '☁️', desc: '曇り' },
            45: { icon: '🌫️', desc: '霧' },
            48: { icon: '🌫️', desc: '霧氷' },
            51: { icon: '🌦️', desc: '小雨' },
            53: { icon: '🌧️', desc: '雨' },
            55: { icon: '🌧️', desc: '強い雨' },
            56: { icon: '🌧️', desc: '冷たい霧雨' },
            57: { icon: '🌧️', desc: '冷たい霧雨' },
            61: { icon: '🌦️', desc: '小雨' },
            63: { icon: '🌧️', desc: '雨' },
            65: { icon: '🌧️', desc: '大雨' },
            66: { icon: '🌧️', desc: '冷たい雨' },
            67: { icon: '🌧️', desc: '冷たい大雨' },
            71: { icon: '❄️', desc: '小雪' },
            73: { icon: '❄️', desc: '雪' },
            75: { icon: '❄️', desc: '大雪' },
            77: { icon: '❄️', desc: '雪粒' },
            80: { icon: '🌦️', desc: 'にわか雨' },
            81: { icon: '🌧️', desc: 'にわか雨' },
            82: { icon: '⛈️', desc: '激しいにわか雨' },
            85: { icon: '🌨️', desc: 'にわか雪' },
            86: { icon: '🌨️', desc: '激しいにわか雪' },
            95: { icon: '⛈️', desc: '雷雨' },
            96: { icon: '⛈️', desc: '雹を伴う雷雨' },
            99: { icon: '⛈️', desc: '激しい雷雨' },
        };
        return map[code] || { icon: '🌤️', desc: '晴れ' };
    }

    // ========== PHOTO GALLERY ==========
    window.cachedGallery = [];
    let currentLightboxIndex = 0;

    window.renderGallery = function renderGallery() {
        const grid = document.getElementById('gallery-grid');
        if (!grid) return;

        const photos = window.cachedGallery || [];

        if (photos.length === 0) {
            grid.innerHTML = `
                <div class="gallery-empty">
                    <div class="empty-icon">📷</div>
                    <p>写真がまだありません</p>
                    <p style="font-size:0.8rem; margin-top:0.5rem;">管理者モードで写真を追加できます</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = '';
        photos.forEach((photo, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item fade-in visible';
            item.innerHTML = `
                <img src="${photo.imageUrl}" alt="${photo.caption || ''}" loading="lazy">
                <div class="gallery-zoom-icon">🔍</div>
                <div class="gallery-item-overlay">
                    <div class="gallery-item-caption">${photo.caption || ''}</div>
                    <div class="gallery-item-date">${photo.date || ''}</div>
                </div>
                <button class="card-delete-btn" data-id="${photo.id}" title="削除">×</button>
            `;

            // ライトボックスを開く
            item.addEventListener('click', (e) => {
                if (e.target.closest('.card-delete-btn')) return;
                openLightbox(index);
            });

            // 削除
            const delBtn = item.querySelector('.card-delete-btn');
            delBtn.addEventListener('click', async (e) => {
                e.stopPropagation();
                if (confirm('この写真を削除しますか？')) {
                    await db.ref('gallery/' + photo.id).remove();
                }
            });

            grid.appendChild(item);
        });

        observeElements();
    };

    // --- Lightbox ---
    function openLightbox(index) {
        const lightbox = document.getElementById('gallery-lightbox');
        const photos = window.cachedGallery || [];
        if (photos.length === 0) return;

        currentLightboxIndex = index;
        updateLightboxContent();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        const lightbox = document.getElementById('gallery-lightbox');
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateLightboxContent() {
        const photos = window.cachedGallery || [];
        if (photos.length === 0) return;

        const photo = photos[currentLightboxIndex];
        document.getElementById('lightbox-img').src = photo.imageUrl;
        document.getElementById('lightbox-img').alt = photo.caption || '';
        document.getElementById('lightbox-caption').textContent = photo.caption || '';
    }

    function lightboxPrev() {
        const photos = window.cachedGallery || [];
        currentLightboxIndex = (currentLightboxIndex - 1 + photos.length) % photos.length;
        updateLightboxContent();
    }

    function lightboxNext() {
        const photos = window.cachedGallery || [];
        currentLightboxIndex = (currentLightboxIndex + 1) % photos.length;
        updateLightboxContent();
    }

    // Lightbox event listeners
    document.querySelector('.lightbox-overlay')?.addEventListener('click', closeLightbox);
    document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
    document.querySelector('.lightbox-prev')?.addEventListener('click', lightboxPrev);
    document.querySelector('.lightbox-next')?.addEventListener('click', lightboxNext);

    // キーボード操作
    document.addEventListener('keydown', (e) => {
        const lightbox = document.getElementById('gallery-lightbox');
        if (!lightbox || !lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') lightboxPrev();
        if (e.key === 'ArrowRight') lightboxNext();
    });

    // --- Gallery Upload ---
    document.getElementById('add-gallery-btn')?.addEventListener('click', () => {
        openModal(document.getElementById('gallery-upload-modal'));
    });

    const galleryPhotoInput = document.getElementById('gallery-photo-input');
    const galleryPreviewContainer = document.getElementById('gallery-preview-container');
    const galleryPreviewGrid = document.getElementById('gallery-preview-grid');

    if (galleryPhotoInput) {
        galleryPhotoInput.addEventListener('change', () => {
            if (galleryPhotoInput.files.length === 0) {
                if (galleryPreviewContainer) galleryPreviewContainer.style.display = 'none';
                return;
            }

            if (galleryPreviewGrid) galleryPreviewGrid.innerHTML = '';
            if (galleryPreviewContainer) galleryPreviewContainer.style.display = 'block';

            Array.from(galleryPhotoInput.files).forEach(file => {
                // iOS/iPadOSの仕様に対応するため、フィルタリングを無効化
                const url = URL.createObjectURL(file);
                const thumb = document.createElement('img');
                thumb.src = url;
                thumb.style.cssText = 'width:80px; height:80px; object-fit:cover; border-radius:6px; border:1px solid var(--border);';
                thumb.onload = () => URL.revokeObjectURL(url);
                if (galleryPreviewGrid) galleryPreviewGrid.appendChild(thumb);
            });
        });
    }

    document.getElementById('gallery-submit')?.addEventListener('click', async () => {
        const captionInput = document.getElementById('gallery-caption-input');
        const photoInput = document.getElementById('gallery-photo-input');
        const progressEl = document.getElementById('gallery-upload-progress');
        const submitBtn = document.getElementById('gallery-submit');

        if (!photoInput || photoInput.files.length === 0) {
            alert('写真を選択してください');
            return;
        }

        const caption = captionInput ? captionInput.value.trim() : '';
        const files = Array.from(photoInput.files);

        if (files.length === 0) {
            alert('画像ファイルを選択してください');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.5';
        submitBtn.textContent = '準備中...';
        
        if (progressEl) {
            progressEl.style.display = 'block';
            progressEl.textContent = 'アップロードを開始します...';
        }

        const now = new Date();
        const dateStr = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;

        try {
            // エラーを個別に追跡するための結果配列
            const uploadResults = [];

            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const fileNum = i + 1;
                const total = files.length;

                try {
                    if (progressEl) progressEl.textContent = `写真 ${fileNum}/${total}: 処理中...`;
                    
                    // 1200px以上にリサイズし、画質を少し上げて保存
                    const compressed = await compressImage(file, 1600, 0.85);
                    const photoId = 'gallery-' + Date.now() + '-' + i;
                    
                    const ext = getExtension(file);
                    const path = `gallery/${photoId}.${ext}`;

                    if (progressEl) progressEl.textContent = `写真 ${fileNum}/${total}: アップロード中...`;

                    const imageUrl = await uploadFileWithProgress(path, compressed, (pct) => {
                        if (progressEl) progressEl.textContent = `写真 ${fileNum}/${total}: ${pct}%`;
                    });

                    await db.ref('gallery/' + photoId).set({
                        id: photoId,
                        imageUrl: imageUrl,
                        caption: caption || (files.length > 1 ? `${caption || '写真'} (${fileNum})` : (caption || '写真')),
                        date: dateStr,
                        timestamp: firebase.database.ServerValue.TIMESTAMP,
                        originalName: file.name
                    });
                    
                    uploadResults.push({ success: true });
                    console.log(`Successfully uploaded gallery item ${fileNum}/${total}`);
                } catch (singleErr) {
                    console.error(`Failed to upload file ${fileNum}:`, singleErr);
                    uploadResults.push({ success: false, name: file.name, error: singleErr });
                }
            }

            const failedCount = uploadResults.filter(r => !r.success).length;
            if (failedCount === 0) {
                if (progressEl) progressEl.innerHTML = '<span style="color:#4caf50; font-weight:bold;">すべて完了しました！ ✅</span>';
                
                // フォームリセット
                if (captionInput) captionInput.value = '';
                if (photoInput) photoInput.value = '';
                if (galleryPreviewContainer) galleryPreviewContainer.style.display = 'none';
                
                setTimeout(() => {
                    closeModal(document.getElementById('gallery-upload-modal'));
                    if (progressEl) progressEl.style.display = 'none';
                }, 1500);
            } else {
                const errors = uploadResults.filter(r => !r.success).map(r => `${r.name}: ${r.error.message || r.error.code || "不明なエラー"}`).join('\n');
                alert(`${files.length}枚中 ${failedCount}枚のアップロードに失敗しました。\n\n【詳細】\n${errors}\n\n※Firebaseのセキュリティルールや、ドメイン設定を確認してください。`);
                if (progressEl) progressEl.textContent = `${failedCount}枚のアップロードに失敗しました`;
            }

        } catch (err) {
            console.error('Gallery fatal error:', err);
            alert('重大なエラーが発生しました。ページを再読み込みしてください。');
            if (progressEl) progressEl.textContent = 'エラーが発生しました';
        } finally {
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
            submitBtn.textContent = '写真を追加する';
        }
    });

    // --- Initial Render ---
    renderNews();
    renderSurveys();
    renderSchedule();
    renderLunch();
    renderMembers();
    renderGallery();
    observeElements();
    fetchWeather();

    // 天気は30分ごとに更新
    setInterval(fetchWeather, 30 * 60 * 1000);

    // --- Firebase Sync ---
    setupFirebaseListeners();
});

// ========== GLOBAL FUNCTIONS ==========
function removeSurveyOption(btn) {
    const row = btn.parentElement;
    const container = row.parentElement;
    if (container.children.length > 2) {
        row.remove();
    } else {
        alert('選択肢は最低2つ必要です');
    }
}
