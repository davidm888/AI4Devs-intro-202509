document.addEventListener('DOMContentLoaded', () => {
    const inputText = document.getElementById('inputText');
    const reverseBtn = document.getElementById('reverseBtn');
    const resultDiv = document.getElementById('result');
    const copyBtn = document.getElementById('copyBtn');

    reverseBtn.addEventListener('click', () => {
        const text = inputText.value;
        const reversedText = text.split('').reverse().join('');
        resultDiv.textContent = reversedText;
    });

    copyBtn.addEventListener('click', () => {
        const textToCopy = resultDiv.textContent;
        if (textToCopy) {
            navigator.clipboard.writeText(textToCopy)
                .then(() => alert('Copied to clipboard!'))
                .catch(() => alert('Failed to copy!'));
        } else {
            alert('Nothing to copy!');
        }
    });
});
