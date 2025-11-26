// Grow Your Desk Visualizer
document.addEventListener('DOMContentLoaded', function() {
    const deskSize = document.getElementById('desk-size');
    const surfaceType = document.getElementById('surface-type');
    const colorTone = document.getElementById('color-tone');
    const growthStage = document.getElementById('growth-stage');
    const deskSurface = document.getElementById('desk-surface');
    const growthBar = document.getElementById('growth-bar');

    // Update desk size
    deskSize.addEventListener('change', function() {
        const size = this.value;
        const sizes = {
            small: '60%',
            medium: '80%',
            large: '95%'
        };
        deskSurface.style.width = sizes[size];
    });

    // Update surface type
    surfaceType.addEventListener('change', function() {
        deskSurface.className = 'desk-surface ' + this.value;
    });

    // Update color tone
    colorTone.addEventListener('change', function() {
        const tones = deskSurface.className.split(' ').filter(c => !['light', 'medium', 'dark'].includes(c));
        deskSurface.className = tones.join(' ') + ' ' + this.value;
    });

    // Update growth stage
    growthStage.addEventListener('input', function() {
        const value = this.value;
        growthBar.style.width = value + '%';
        
        // Update opacity based on growth stage
        const opacity = value / 100;
        deskSurface.style.opacity = Math.max(0.3, opacity);
        
        // Update mycelium pattern visibility
        const pattern = deskSurface.querySelector('.mycelium-pattern');
        if (pattern) {
            pattern.style.opacity = opacity * 0.6;
        }
    });

    // Initialize
    surfaceType.dispatchEvent(new Event('change'));
    colorTone.dispatchEvent(new Event('change'));
});

// Carbon Footprint Calculator
document.addEventListener('DOMContentLoaded', function() {
    const calculateBtn = document.getElementById('calculate-btn');
    const furnitureType = document.getElementById('furniture-type');
    const quantity = document.getElementById('quantity');
    const myceliumCarbon = document.getElementById('mycelium-carbon');
    const traditionalCarbon = document.getElementById('traditional-carbon');
    const savingsValue = document.getElementById('savings-value');

    // Carbon footprint data (kg CO₂ per unit)
    const carbonData = {
        desk: {
            mycelium: -2.5,  // Negative = sequestered
            traditional: 15.3
        },
        chair: {
            mycelium: -1.2,
            traditional: 8.7
        },
        panel: {
            mycelium: -0.8,
            traditional: 4.2
        }
    };

    function calculateImpact() {
        const type = furnitureType.value;
        const qty = parseInt(quantity.value) || 1;
        
        const myceliumImpact = carbonData[type].mycelium * qty;
        const traditionalImpact = carbonData[type].traditional * qty;
        const savings = Math.abs(myceliumImpact) + traditionalImpact;

        // Update display with animation
        animateValue(myceliumCarbon, 0, myceliumImpact, 1000, true);
        animateValue(traditionalCarbon, 0, traditionalImpact, 1000, false);
        animateValue(savingsValue, 0, savings, 1000, false);
    }

    function animateValue(element, start, end, duration, isNegative) {
        const startTime = performance.now();
        const sign = isNegative && end < 0 ? '' : (end >= 0 ? '+' : '');
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = start + (end - start) * easeOut;
            
            element.textContent = sign + current.toFixed(1) + ' kg CO₂';
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }

    calculateBtn.addEventListener('click', calculateImpact);
    
    // Calculate on initial load
    calculateImpact();
    
    // Recalculate when inputs change
    furnitureType.addEventListener('change', calculateImpact);
    quantity.addEventListener('input', calculateImpact);
});

// Add some interactive animations
document.addEventListener('DOMContentLoaded', function() {
    // Animate network nodes
    const nodes = document.querySelectorAll('.network-node');
    nodes.forEach((node, index) => {
        node.style.animationDelay = (index * 0.3) + 's';
    });

    // Add hover effect to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'transform 0.3s ease';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});
