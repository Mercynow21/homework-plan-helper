document.addEventListener('DOMContentLoaded', () => {
    const checklist = document.getElementById('checklist');

    checklist.addEventListener('change', (event) => {
        if (event.target.tagName === 'INPUT' && event.target.type === 'checkbox') {
            const label = event.target.parentElement;
            if (event.target.checked) {
                label.style.textDecoration = 'line-through';
                label.style.color = '#95a5a6';
            } else {
                label.style.textDecoration = 'none';
                label.style.color = '#333';
            }
        }
    });
});
