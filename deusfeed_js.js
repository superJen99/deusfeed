document.addEventListener('DOMContentLoaded', function() { // DOMContentLoaded is best practice

    const rightSide = document.querySelector('.right-section');
    const leftSide = document.querySelector('.left-section');
    const contentWrapper = document.querySelector('.content-wrapper');

    // Null check (good practice)
    if (!rightSide || !leftSide || !contentWrapper) {
        console.error("One or more required elements not found!");
        return; // Exit if elements are missing
    }

    let isResizing = false;
    let startX, startWidth;

    rightSide.addEventListener('mousedown', (event) => {
        isResizing = true;
        startX = event.clientX;
        startWidth = rightSide.offsetWidth;

        // Explicitly set cursor during resize
        document.body.style.cursor = 'ew-resize';

        document.addEventListener('mousemove', resize);
        document.addEventListener('mouseup', stopResize);
        event.preventDefault(); // Prevent text selection during drag
    });

    function resize(event) {
        if (!isResizing) return;

        requestAnimationFrame(() => {
            let deltaX = startX - event.clientX;
            let newWidth = startWidth + deltaX;

            let totalWidth = contentWrapper.offsetWidth;

            // Ensure width stays within allowed range
            if (newWidth > 250 && newWidth < totalWidth * 0.6) {
                rightSide.style.flexBasis = `${newWidth}px`;
                leftSide.style.flexBasis = `${totalWidth - newWidth - 0.02*totalWidth}px`; //calculate based on total width, and factor in margin.
            }
        });
    }

    function stopResize() {
        isResizing = false;

        // Reset cursor
        document.body.style.cursor = '';

        document.removeEventListener('mousemove', resize);
        document.removeEventListener('mouseup', stopResize);
    }
});