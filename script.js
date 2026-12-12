
/* ===================================
   全ページ共通：イントロ制御
=================================== */

if (sessionStorage.getItem("imcVisited")) {
    document.documentElement.classList.add("skip-intro");
}

sessionStorage.setItem("imcVisited", "1");


/* ===================================
   アルバム記事データ・表示処理
   album.html 専用
=================================== */

function initAlbum() {

    const recentList = document.getElementById("recent-list");
    const archiveList = document.getElementById("archive-list");
    const articlesArea = document.getElementById("album-articles");
    const monthHeading = document.getElementById("month-heading");

    // アルバム用の要素がなければ終了
    if (!recentList || !archiveList || !articlesArea || !monthHeading) {
        return;
    }

    // ===================================
    // アルバム記事データ
    // ===================================

    const albumData = [
        {
            date: "2026-11-10",
            title: "ロボコン県大会",
            description: `11月8日（日）に、玉湯学園でロボットコンテスト県大会が行われ、本校の情報メディア部の生徒が出場しました。
以下の生徒が入賞し、12月6日（日）に鳥取県で行われる中四国大会に出場します。引き続き応援をよろしくお願いします。
＜基礎部門＞ 2位「リトマス2」宇都宮　3位「桜観」鐘撞　4位「未来」土屋`,
            images: [
                "images/2026robokon1.jpg",
                "images/2026robokon2.jpg",
                "images/2026robokon3.jpg",
                "images/2026robokon4.jpg"
            ]
        },

        // ▼ 新しい記事はこの下に追加
        // {
        //     date: "2026-12-10",
        //     title: "活動報告",
        //     description: "活動内容です。",
        //     images: [
        //         "images/photo1.jpg",
        //         "images/photo2.jpg"
        //     ]
        // },

    ];

    let selectedMonth = null;

    // 日付順に並び替え
    albumData.sort((a, b) => b.date.localeCompare(a.date));


    // ===================================
    // 日付・年月の処理
    // ===================================

    // 年月を取得
    function getMonth(date) {
        return date.substring(0, 7);
    }

    // 年月の表示形式
    function formatMonth(month) {
        const [year, m] = month.split("-");
        return `${year}年${Number(m)}月`;
    }

    // 日付の表示形式
    function formatDate(date) {
        return date.replaceAll("-", ".");
    }


    // ===================================
    // RECENT ENTRY
    // ===================================

    function createRecentList() {

        recentList.innerHTML = "";

        albumData.slice(0, 5).forEach((article) => {

            const li = document.createElement("li");
            const a = document.createElement("a");

            a.href = "#";
            a.textContent =
                `${formatDate(article.date)} ${article.title}`;

            a.addEventListener("click", (e) => {

                e.preventDefault();

                selectedMonth = getMonth(article.date);

                renderArchive();
                renderArticles();

                // 該当記事までスクロール
                setTimeout(() => {
                    document.getElementById(
                        `article-${albumData.indexOf(article)}`
                    )?.scrollIntoView({
                        behavior: "smooth"
                    });
                }, 50);

            });

            li.appendChild(a);
            recentList.appendChild(li);

        });

    }


    // ===================================
    // ARCHIVE
    // ===================================

    function createArchiveList() {

        archiveList.innerHTML = "";

        const months = [...new Set(
            albumData.map(article => getMonth(article.date))
        )];

        months.forEach(month => {

            const li = document.createElement("li");
            const a = document.createElement("a");

            a.href = "#";
            a.textContent = formatMonth(month);

            a.addEventListener("click", (e) => {

                e.preventDefault();

                selectedMonth = month;

                renderArchive();
                renderArticles();

            });

            li.appendChild(a);
            archiveList.appendChild(li);

        });

    }


    // ===================================
    // 記事表示
    // ===================================

    function renderArticles() {

        articlesArea.innerHTML = "";

        if (!selectedMonth) {
            monthHeading.textContent = "最新の記事";
        } else {
            monthHeading.textContent = formatMonth(selectedMonth);
        }

        const filtered = albumData.filter(article =>
            !selectedMonth || getMonth(article.date) === selectedMonth
        );

        if (filtered.length === 0) {
            articlesArea.textContent = "記事はありません。";
            return;
        }

        filtered.forEach((article) => {

            const articleElement = document.createElement("article");
            articleElement.className = "album-article";

            // 記事の識別番号
            articleElement.id =
                `article-${albumData.indexOf(article)}`;

            const date = document.createElement("span");
            date.className = "album-date";
            date.textContent = formatDate(article.date);

            const title = document.createElement("h3");
            title.textContent = article.title;

            const description = document.createElement("p");
            description.textContent = article.description;

            const images = document.createElement("div");
            images.className = "album-images";

            article.images.forEach(src => {

                const img = document.createElement("img");

                img.src = src;
                img.alt = article.title;

                images.appendChild(img);

            });

            articleElement.append(
                date,
                title,
                images,
                description
            );

            articlesArea.appendChild(articleElement);

        });

    }


    // ===================================
    // アーカイブの選択状態
    // ===================================

    function renderArchive() {

        archiveList.querySelectorAll("a").forEach(a => {

            a.style.fontWeight =
                selectedMonth &&
                a.textContent === formatMonth(selectedMonth)
                    ? "bold"
                    : "normal";

        });

    }


    // ===================================
    // 初期表示
    // ===================================

    createRecentList();
    createArchiveList();
    renderArticles();
    renderArchive();

}


// ===================================
// DOM読み込み後にアルバムを初期化
// ===================================

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initAlbum);

} else {

    initAlbum();

}
