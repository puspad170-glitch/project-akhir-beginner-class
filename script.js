const headline = {
    title: "Rumor AI Menggantikan Pekerjaan, Benarkah Lulusan Teknik Informatika Sulit Mendapatkan Kerja?",
    date: "17 Januari 2026",
    image: "img/foto_1.jpg",
    content: "Perkembangan Artificial Intelligence (AI) yang semakin pesat memunculkan berbagai kekhawatiran di masyarakat, khususnya di kalangan mahasiswa dan lulusan jurusan Teknik Informatika. Banyak yang beranggapan bahwa kemampuan AI dalam menulis kode, menganalisis data, dan mengotomatisasi pekerjaan akan mengurangi kebutuhan tenaga kerja manusia di bidang teknologi.\n\nRumor tersebut membuat sebagian mahasiswa merasa ragu terhadap prospek kerja setelah lulus. Tidak sedikit yang mempertanyakan apakah jurusan Teknik Informatika masih relevan di masa depan. Namun, pandangan ini tidak sepenuhnya benar. AI hadir sebagai alat bantu untuk meningkatkan efisiensi kerja manusia, bukan sebagai pengganti total.\n\nDi dunia industri, lulusan Teknik Informatika tetap dibutuhkan untuk merancang sistem, mengelola infrastruktur teknologi, memastikan keamanan data, serta mengambil keputusan berbasis analisis. Perusahaan justru mencari talenta yang mampu memahami cara kerja AI dan mengintegrasikannya ke dalam sistem.\n\nDengan terus mengembangkan keterampilan dan beradaptasi dengan teknologi baru, lulusan Teknik Informatika memiliki peluang besar untuk tetap relevan dan berperan penting di era digital."
};

const newsData = [
    {
        title: "Mahasiswa Teknik Informatika Mulai Khawatir Prospek Kerja di Era AI",
        image: "img/foto_2.jpg",
        content: "Meningkatnya penggunaan teknologi AI di berbagai sektor industri memunculkan kekhawatiran di kalangan mahasiswa Teknik Informatika. Banyak mahasiswa merasa persaingan kerja akan semakin ketat akibat otomatisasi. Meski demikian, para akademisi menilai bahwa penguasaan AI justru dapat menjadi nilai tambah bagi lulusan Informatika."
    },
    {
        title: "AI Mengubah Dunia Kerja, Bukan Menghilangkan Profesi IT",
        image: "img/foto_3.jpg",
        content: "Perkembangan AI memang membawa perubahan besar dalam dunia kerja, termasuk di bidang teknologi informasi. Beberapa tugas rutin kini dapat dilakukan secara otomatis, namun hal ini tidak berarti profesi IT akan hilang. Sebaliknya, muncul kebutuhan baru terhadap tenaga ahli yang mampu mengelola dan mengawasi sistem berbasis AI."
    },
    {
        title: "Adaptasi Skill Jadi Kunci Bersaing di Dunia Kerja Digital",
        image: "img/foto_4.jpg",
        content: "Di tengah pesatnya perkembangan teknologi, kemampuan beradaptasi menjadi kunci utama bagi lulusan Teknik Informatika. Dunia kerja kini menuntut lebih dari sekadar kemampuan teknis, seperti kemampuan berpikir kritis, komunikasi, dan pemecahan masalah. Penguasaan AI dan teknologi pendukung lainnya menjadi bekal penting."
    },
    {
        title: "Dosen dan Praktisi Nilai AI Sebagai Peluang, Bukan Ancaman",
        image: "img/foto_5.jpg",
        content: "Sejumlah dosen dan praktisi teknologi menilai AI sebagai peluang besar bagi lulusan Teknik Informatika. AI dapat dimanfaatkan untuk meningkatkan produktivitas dan inovasi. Mahasiswa diharapkan mampu memanfaatkan teknologi ini sebagai alat bantu dalam menciptakan solusi yang bermanfaat."
    }
];

const headlineTitle = document.getElementById("headlineTitle");
const headlineDate = document.getElementById("headlineDate");
const headlineImage = document.getElementById("headlineImage");
const headlineContent = document.getElementById("headlineContent");
const newsList = document.getElementById("newsList");
const randomBtn = document.getElementById("randomBtn");

function renderHeadline(data) {
    headlineTitle.innerText = data.title;
    headlineDate.innerText = data.date;
    headlineImage.src = data.image;
    headlineContent.innerText = data.content;
}

function renderNews(data) {
    newsList.innerHTML = "";
    data.forEach(news => {
        newsList.innerHTML += `
            <div class="news-card">
                <h3>${news.title}</h3>
                <img src="${news.image}">
                <p>${news.content}</p>
            </div>
        `;
    });
}

randomBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * newsData.length);
    renderNews([newsData[randomIndex]]);
});

renderHeadline(headline);
renderNews(newsData);
