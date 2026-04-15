// Restaurant Landing Page - Interactive Script

document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.animated-btn');
    
    // Ripple effect on click
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            createRipple(e, this);
            
            // Get button type and show message
            const btnText = this.querySelector('.btn-text').textContent;
            showNotification(`Welcome, ${btnText}! Redirecting...`);
            
            // Simulate navigation delay
            setTimeout(() => {
                console.log(`Navigating to ${btnText} portal...`);
                // window.location.href = `/${btnText.toLowerCase()}`;
            }, 1500);
        });
        
        // Magnetic hover effect
        button.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            this.style.transform = `translate(${x * 0.1}px, ${y * 0.1 - 10}px) scale(1.05)`;
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Create ripple effect
    function createRipple(e, button) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
        ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    // Notification system
    function showNotification(message) {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        const notification = document.createElement('div');
        notification.classList.add('notification');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%) translateY(-100px);
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            color: #fff;
            padding: 1rem 2rem;
            border-radius: 50px;
            font-size: 1rem;
            font-weight: 500;
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(0)';
        }, 10);
        
        // Animate out
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(-100px)';
            setTimeout(() => {
                notification.remove();
            }, 400);
        }, 2000);
    }
    
    // Parallax effect on mouse move
    document.addEventListener('mousemove', function(e) {
        const elements = document.querySelectorAll('.floating-element');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        elements.forEach((element, index) => {
            const speed = (index + 1) * 20;
            const xOffset = (0.5 - x) * speed;
            const yOffset = (0.5 - y) * speed;
            
            element.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        const buttons = document.querySelectorAll('.animated-btn');
        let currentIndex = Array.from(buttons).findIndex(btn => btn === document.activeElement);
        
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            currentIndex = (currentIndex + 1) % buttons.length;
            buttons[currentIndex].focus();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            currentIndex = currentIndex <= 0 ? buttons.length - 1 : currentIndex - 1;
            buttons[currentIndex].focus();
        } else if (e.key === 'Enter' && currentIndex >= 0) {
            buttons[currentIndex].click();
        }
    });
    
    // Add focus styles for accessibility
    buttons.forEach(button => {
        button.addEventListener('focus', function() {
            this.style.outline = '3px solid rgba(233, 69, 96, 0.5)';
            this.style.outlineOffset = '4px';
        });
        
        button.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
    
    // Logo animation on load
    const logo = document.querySelector('.logo');
    logo.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    logo.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});
