// Matrix rain effect
        function createMatrixRain() {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            document.getElementById('matrixBg').appendChild(canvas);
            
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            
            const chars = 'I Love You';
            const fontSize = 40; // chữ to hơn
            const columns = canvas.width / fontSize;
            const drops = Array(Math.floor(columns)).fill(1);
            
            function draw() {
                ctx.fillStyle = 'rgba(238, 138, 205, 0.08)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                // Đậm và rõ hơn
                ctx.shadowColor = '#db1298ff';
                ctx.shadowBlur = 8;
                ctx.fillStyle = '#d10d8cff';
                ctx.font = 'bold ' + fontSize + 'px monospace';
                for (let i = 0; i < drops.length; i++) {
                    const text = chars[Math.floor(Math.random() * chars.length)];
                    ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                        drops[i] = 0;
                    }
                    drops[i]++;
                }
                ctx.shadowBlur = 0;
            }
            
            setInterval(draw, 35);
        }

        // Boot sequence animation
        function animateBootSequence() {
            const bootLines = document.querySelectorAll('.boot-line');
            bootLines.forEach((line, index) => {
                line.style.animationDelay = (index * 0.8) + 's';
            });
        }

        // Password validation
        const correctPassword = 'emyeuanh'; // Thay đổi password tại đây
        const passwordInput = document.getElementById('passwordInput');
        const errorMessage = document.getElementById('errorMessage');
        const successMessage = document.getElementById('successMessage');
        const loginScreen = document.getElementById('loginScreen');
    // const cursor = document.getElementById('cursor');




    // Luôn hiện rõ ký tự khi nhập pass
    passwordInput.type = 'text';

        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                validatePassword();
            }
        });

        function validatePassword() {
            const enteredPassword = passwordInput.value;
            
            if (enteredPassword === correctPassword) {
                showSuccess();
            } else {
                showError('Sai rồi buồn quá huhu');
                passwordInput.value = '';
                passwordInput.focus();
            }
        }

        function showError(message) {
            errorMessage.textContent = message;
            errorMessage.style.display = 'block';
            errorMessage.style.opacity = '1';
            setTimeout(() => {
                errorMessage.style.opacity = '0';
                setTimeout(() => {
                    errorMessage.style.display = 'none';
                }, 500);
            }, 3000);
        }

       function showSuccess() {
    // cursor.style.display = 'none';
    successMessage.textContent = '✓ Xác thực thành công!';
    successMessage.style.display = 'block';
    setTimeout(() => {
        window.location.href = 'giaodien2.html';
    }, 1000);
}

        // Focus on password input when page loads
        window.addEventListener('load', () => {
            createMatrixRain();
            animateBootSequence();
            setTimeout(() => {
                passwordInput.focus();
            }, 4000);
        });

        // Prevent context menu
        document.addEventListener('contextmenu', e => e.preventDefault());