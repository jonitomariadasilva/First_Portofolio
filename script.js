function scrollToElement(elementSelector, instance = 0) {
    // Select all elements that match the given selector
    const elements = document.querySelectorAll(elementSelector);
    // Check if there are elements matching the selector and if the requested instance exists
    if (elements.length > instance) {
        const targetElement = elements[instance];
        
        // 1. Hitung posisi elemen relatif terhadap viewport saat ini
       const elementPosition = targetElement.getBoundingClientRect().top;
        
        // 2. Hitung posisi scroll saat ini (berapa jauh user sudah scroll ke bawah)
        const offsetPosition = elementPosition + window.scrollY - 150; // <--- Kurangi 50px di sini

        // 3. Lakukan scroll dengan smooth ke posisi yang sudah disesuaikan
        window.scrollTo({
           top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

const menuIcon = document.getElementById("menu-icon");
const menuList = document.getElementById("menu-list");
const link = document.getElementById("link");
const link1 = document.getElementById("link1");
const link2 = document.getElementById("link2");
const link3 = document.getElementById("link3");
const link4 = document.getElementById("link4");
const link5 = document.getElementById("link5");


menuIcon.addEventListener("click", () => {
    menuList.classList.toggle("active");
});

link.addEventListener('click', (e) => {
    e.preventDefault(); // <--- Mencegah browser lompat ke atas / refresh
    scrollToElement('.container');
});

link1.addEventListener('click', (e) => {
    e.preventDefault(); // <--- Mencegah browser lompat ke atas / refresh
    scrollToElement('.header');
});

link2.addEventListener('click', (e) => {
    e.preventDefault(); // <--- Mencegah browser lompat ke atas / refresh
    scrollToElement('.header', 1);
});

link3.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToElement('.header', 2);
});

link4.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToElement('.header', 3);
});

link5.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToElement('.column');
});
