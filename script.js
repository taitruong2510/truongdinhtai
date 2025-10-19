document.addEventListener('DOMContentLoaded', () => {
    const screen1 = document.getElementById('screen1');
    const screen2 = document.getElementById('screen2');
    const screen3 = document.getElementById('screen3');
    const bunnyImage = document.getElementById('bunny-image');
    const nextMessageBtn = document.getElementById('next-message-btn');
    const messageBox = document.getElementById('message-box');
    const backgroundMusic = document.getElementById('background-music');
    
    // Nếu có nhạc nền, hãy bỏ dấu comment
    // const backgroundMusic = document.getElementById('background-music'); 
    let messageStage = 0;

    // --- Màn hình 1: Lắng nghe sự kiện click vào ảnh thỏ ---
    bunnyImage.addEventListener('click', () => {
    // Phát nhạc (cần tương tác của người dùng để phát)
        backgroundMusic.play().catch(e => console.log("Lỗi phát nhạc:", e));
        // Chuyển sang màn hình 2
        screen1.classList.remove('active');
        screen2.classList.add('active');
        
        // Phát nhạc (nếu có)
        // backgroundMusic.play().catch(e => console.log("Lỗi phát nhạc:", e));
    });

    // --- Màn hình 2: Xử lý nút "Tiếp tục" ---
    nextMessageBtn.addEventListener('click', () => {
        const messages = [
            "Nhân ngày Phụ nữ Việt Nam 20/10, em xin gửi lời chúc tốt đẹp nhất đến chị. Chúc chị luôn khỏe mạnh, rạng rỡ, và thành công trong mọi dự định. Hy vọng ngày hôm nay và mọi ngày khác trong năm chị đều nhận được những điều tuyệt vời nhất!", 
            "Chúc mừng Ngày 20/10, Em rất trân trọng sự tử tế của chị. Chúc chị luôn giữ được nụ cười tươi tắn và nhiệt huyết như bây giờ, mãi là nguồn cảm hứng cho những người xung quanh. Chúc chị một ngày thật ý nghĩa và hạnh phúc bên gia đình!🤗", 
            "Chúc chị có một Ngày Phụ nữ Việt Nam 20/10 thật vui vẻ, ấm áp và ngập tràn yêu thương. Chúc chị luôn xinh đẹp và gặt hái được nhiều thành công trong cuộc sống!",
            "Chúc chị luôn may mắn và thành công!",
            "Chúc chị sẽ luôn là chính mình ❤️"
        ];
        
        messageStage++;
        const messageParagraph = messageBox.querySelector('p');
        const messageTitle = messageBox.querySelector('h2');

        if (messageStage <= messages.length) {
            // Thay đổi nội dung tin nhắn
            messageParagraph.textContent = messages[messageStage - 1];
            messageTitle.textContent = (messageStage === 1) ? "Lời chúc 1/5" : ""; // Tiêu đề chỉ hiện lần đầu
            
            if (messageStage === messages.length) {
                nextMessageBtn.textContent = "Nhận món quà cuối cùng!";
            }
        } else {
            // Chuyển sang màn hình cuối
            screen2.classList.remove('active');
            screen3.classList.add('active');
            createFinalAnimation();
        }
    });

    // --- Màn hình 3: Hàm tạo hoạt hình cuối cùng ---
    function createFinalAnimation() {
        const animationArea = document.getElementById('animation-area');
        const imageUrl = 'ebecamhoa.jpg'; // <-- Đường dẫn ảnh cô gái

        for (let i = 0; i < 50; i++) { // Tạo 50 thẻ ảnh
            const card = document.createElement('img');
            card.src = imageUrl; // Gán đường dẫn ảnh
            card.alt = 'Ảnh ebecamhoa';
            card.classList.add('floating-card');

            // Đặt vị trí ban đầu ngẫu nhiên
            card.style.left = `${Math.random() * 100}vw`;
            card.style.top = `${Math.random() * 100}vh`;
            
            // Đặt delay hoạt hình ngẫu nhiên để các ảnh không chạy cùng lúc
            card.style.animationDelay = `-${Math.random() * 10}s`;

            animationArea.appendChild(card);
        }
    }
});