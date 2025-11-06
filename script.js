function generateCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'LIKE-';
    for (let i = 0; i < 12; i++) {
        if (i > 0 && i % 4 === 0) code += '-';
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

function generateCard() {
    const name = document.getElementById('recipientName').value;
    const amount = document.getElementById('amount').value;
    const message = document.getElementById('message').value;

    document.getElementById('previewName').innerText = name || 'Recipient Name';
    document.getElementById('previewMessage').innerText = message || 'Your special message appears here!';
    document.getElementById('previewAmount').innerText = '₹' + (amount || 0);
    document.getElementById('previewCode').innerText = generateCode();
}
