// ========== DARK / LIGHT MODE ==========
const darkModeToggle = document.getElementById('darkModeToggle');

function toggleDarkMode() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  darkModeToggle.textContent = isDark ? '☀️ Mode Terang' : '🌙 Mode Malam';
  localStorage.setItem('bookTheme', isDark ? 'dark' : 'light');
}

const savedTheme = localStorage.getItem('bookTheme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark');
  darkModeToggle.textContent = '☀️ Mode Terang';
}

darkModeToggle.addEventListener('click', toggleDarkMode);

// ========== JAM & SAPAAN WAKTU ==========
const greetingText = document.getElementById('greetingText');
const liveClock = document.getElementById('liveClock');

function updateClockAndGreeting() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  liveClock.textContent = `${hours}:${minutes}:${seconds}`;
  
  let greeting = '';
  if (hours >= 5 && hours < 11) greeting = '🌅 Selamat pagi, Meisya!';
  else if (hours >= 11 && hours < 15) greeting = '☀️ Selamat siang, Meisya! Saatnya baca';
  else if (hours >= 15 && hours < 18) greeting = '🌤️ Selamat sore, Meisya! Nikmati buku';
  else greeting = '🌙 Selamat malam, Meisya! Baca sampai larut?';
  
  greetingText.textContent = `📖 ${greeting}`;
}

updateClockAndGreeting();
setInterval(updateClockAndGreeting, 1000);

// ========== FITUR 1 : BIODATA + SEMBUNYIKAN ==========
const readerProfile = {
  nama: "Meisya Putri Jenicka",
  panggilan: "Meimei",
  genreFavorit: "Fiksi Sastra, Romance, Self Development",
  bukuFavorit: "cantik adalah luka, harry potter series, dan bumi series",
  quote: "Membaca adalah pelukan yang tak pernah gagal untuk menenangkanmu dihari yang berat.",
  targetTahun: "45 buku di tahun ini"
};

const defaultBioText = "🌿 <em>Klik tombol untuk membaca profil Meisya ...</em>";

function displayBioData() {
  const bioContainer = document.getElementById("bioDisplay");
  bioContainer.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:6px;">
      <p><strong>📛 Nama :</strong> ${readerProfile.nama} (${readerProfile.panggilan})</p>
      <p><strong>📚 Genre favorit :</strong> ${readerProfile.genreFavorit}</p>
      <p><strong>⭐ Buku favorit :</strong> ${readerProfile.bukuFavorit}</p>
      <p><strong>🍃 Motto baca :</strong> “${readerProfile.quote}”</p>
      <p><strong>🎯 Target membaca :</strong> ${readerProfile.targetTahun}</p>
      <p style="margin-top:6px;"><em>📖 "Buku terbaik adalah yang membuatmu merasa tidak sendirian."</em></p>
    </div>
  `;
  const panelBio = document.getElementById("bioPanel");
  panelBio.style.transform = "scale(1.01)";
  setTimeout(() => { panelBio.style.transform = "scale(1)"; }, 200);
}

function hideBioData() {
  const bioContainer = document.getElementById("bioDisplay");
  bioContainer.innerHTML = defaultBioText;
  const panelBio = document.getElementById("bioPanel");
  panelBio.style.transform = "scale(0.99)";
  setTimeout(() => { panelBio.style.transform = "scale(1)"; }, 200);
}

document.getElementById("revealBioBtn").addEventListener("click", displayBioData);
document.getElementById("hideBioBtn").addEventListener("click", hideBioData);

// ========== FITUR 2 : MANIPULASI WARNA ==========
function getWarmPastel() {
  const warmColors = ["#FDF1E0", "#F9E7D2", "#F3E1CC", "#FDEBD8", "#F5E3D0", "#EFE0C9", "#F8EDDD", "#FFEFE0", "#EEDDBF", "#FCE9D4"];
  return warmColors[Math.floor(Math.random() * warmColors.length)];
}

function getDarkTextColor() {
  const textShades = ["#4A2C1A", "#5F3F2A", "#6B3E1F", "#3E2A1F", "#8B5A2B", "#2C3E2B"];
  return textShades[Math.floor(Math.random() * textShades.length)];
}

const moodCardDiv = document.getElementById("moodCard");
const moodTextSpan = document.getElementById("moodText");

function changeCardBackground() {
  moodCardDiv.style.backgroundColor = getWarmPastel();
}

function changeTextColorMood() {
  moodTextSpan.style.color = getDarkTextColor();
}

function resetMoodStyle() {
  moodCardDiv.style.backgroundColor = "";
  moodTextSpan.style.color = "";
  moodCardDiv.style.transform = "scale(0.99)";
  setTimeout(() => { moodCardDiv.style.transform = ""; }, 150);
}

document.getElementById("bgMoodBtn").addEventListener("click", changeCardBackground);
document.getElementById("textMoodBtn").addEventListener("click", changeTextColorMood);
document.getElementById("resetMoodBtn").addEventListener("click", resetMoodStyle);

// ========== PROGRESS BACA ==========
let finishedBooks = parseInt(localStorage.getItem('finishedBooks')) || 0;
const targetBooks = 45;

function updateProgressDisplay() {
  const bookCountElem = document.getElementById('bookCount');
  const progressFill = document.getElementById('progressFill');
  bookCountElem.textContent = finishedBooks;
  let percentage = (finishedBooks / targetBooks) * 100;
  percentage = Math.min(percentage, 100);
  progressFill.style.width = `${percentage}%`;
  localStorage.setItem('finishedBooks', finishedBooks);
}

function incrementBook() {
  if (finishedBooks < targetBooks) {
    finishedBooks++;
    updateProgressDisplay();
  } else {
    alert("🎉 Selamat, Meisya! Kamu sudah mencapai target 45 buku tahun ini! Luar biasa!");
  }
}

function resetProgress() {
  if (confirm("Yakin ingin mereset progres baca, Meisya? Semua data akan hilang.")) {
    finishedBooks = 0;
    updateProgressDisplay();
  }
}

document.getElementById('incrementBook').addEventListener('click', incrementBook);
document.getElementById('resetBookProgress').addEventListener('click', resetProgress);
updateProgressDisplay();

// ========== FITUR 3 : WISHLIST BUKU DINAMIS ==========
let wishlistBooks = JSON.parse(localStorage.getItem('wishlistBooks')) || [];
const wishlistUl = document.getElementById("wishlistUl");
const bookInputField = document.getElementById("bookInput");
const addBookButton = document.getElementById("addBookBtn");

function renderWishlist() {
  wishlistUl.innerHTML = "";
  if (wishlistBooks.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-wishlist";
    emptyItem.innerText = "📭 Rak Meisya masih kosong. Yuk isi buku impian!";
    wishlistUl.appendChild(emptyItem);
    return;
  }
  
  wishlistBooks.forEach((bookTitle, idx) => {
    const listItem = document.createElement("li");
    const titleSpan = document.createElement("span");
    titleSpan.textContent = bookTitle;
    titleSpan.style.flex = "1";
    titleSpan.style.fontWeight = "500";
    
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "❌";
    deleteButton.className = "delete-book";
    
    deleteButton.addEventListener("click", (e) => {
      e.stopPropagation();
      wishlistBooks.splice(idx, 1);
      renderWishlist();
      localStorage.setItem('wishlistBooks', JSON.stringify(wishlistBooks));
    });
    
    listItem.appendChild(titleSpan);
    listItem.appendChild(deleteButton);
    wishlistUl.appendChild(listItem);
  });
}

function addNewBook() {
  const newBook = bookInputField.value.trim();
  if (newBook === "") {
    bookInputField.style.borderColor = "#e74c3c";
    setTimeout(() => {
      bookInputField.style.borderColor = "var(--input-border)";
    }, 500);
    return;
  }
  wishlistBooks.push(newBook);
  renderWishlist();
  localStorage.setItem('wishlistBooks', JSON.stringify(wishlistBooks));
  bookInputField.value = "";
  bookInputField.focus();
}

addBookButton.addEventListener("click", addNewBook);
bookInputField.addEventListener("keypress", (event) => {
  if (event.key === "Enter") addNewBook();
});

if (wishlistBooks.length === 0) {
  wishlistBooks.push("🌿 'Laut Bercerita' - Leila S. Chudori", "🍂 'Filosofi Teras' - Henry Manampiring");
  renderWishlist();
  localStorage.setItem('wishlistBooks', JSON.stringify(wishlistBooks));
} else {
  renderWishlist();
}