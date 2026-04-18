let dataTable = [
    { nama: 'Valen', email: 'valen@civitas.ukrida.ac.id.com', kota: 'Jakarta', pesan: 'Halo, ini contoh pesan.' },
    { nama: 'Chendra', email: 'chendra@civitas.ukrida.ac.id.com', kota: 'Bojong', pesan: 'Saya ingin tahu lebih banyak.' },
    { nama: 'Richard', email: 'richard@civitas.ukrida.ac.id.com', kota: 'Depok', pesan: 'Tanya soal katalog terbaru.' },
    { nama: 'Efenni', email: 'efenni@civitas.ukrida.ac.id.com', kota: 'Karang Tengah', pesan: 'Silakan hubungi saya kembali.' }
];

function changeText() {
    let textElement = document.getElementById('text-to-change');
    textElement.textContent = 'My Website Saya';
}

function displayInput(event) {
    let displayElement = document.getElementById('name-display');
    displayElement.textContent = event.target.value;
}

function changeTextColor(element, color) {
    element.style.color = color;
}

function getStoredSubmissions() {
    const raw = localStorage.getItem('submittedForms');
    return raw ? JSON.parse(raw) : [];
}

function addStoredSubmission(submission) {
    if (!submission || !submission.nama) return;
    const stored = getStoredSubmissions();
    stored.push(submission);
    localStorage.setItem('submittedForms', JSON.stringify(stored));
}

function loadStoredSubmissionsToTable() {
    const stored = getStoredSubmissions();
    stored.forEach(item => {
        dataTable.push({
            nama: item.nama || '—',
            email: item.email || '—',
            kota: item.kota || '—',
            pesan: item.pesan || '—'
        });
    });
}

function renderTable() {
    let tbody = document.querySelector('.data-table tbody') || document.querySelector('.flex-table tbody');
    if (!tbody) return;
    tbody.innerHTML = ''; 
    
    for (let i = 0; i < dataTable.length; i++) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td onmouseover="changeTextColor(this, 'blue')" onmouseout="changeTextColor(this, 'black')">${dataTable[i].nama}</td>
            <td>${dataTable[i].email || '—'}</td>
            <td>${dataTable[i].kota || '—'}</td>
            <td>${dataTable[i].pesan || '—'}</td>
        `;
        tbody.appendChild(row);
    }
}

function handleAddData(event) {
    event.preventDefault();
    
    let nama = document.getElementById('nama').value.trim();
    let email = document.getElementById('email').value.trim();
    let kota = document.getElementById('kota').value.trim();
    let pesan = document.getElementById('pesan').value.trim();
    
    if (nama && email && kota && pesan) {
        dataTable.push({ nama, email, kota, pesan });
        renderTable();
        
        document.getElementById('nama').value = '';
        document.getElementById('email').value = '';
        document.getElementById('kota').value = '';
        document.getElementById('pesan').value = '';
    } else {
        alert('Semua field harus diisi!');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Burger Menu Functionality
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', function() {
            burgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                burgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.navbar')) {
                burgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    let addDataForm = document.getElementById('add-data-form');
    if (addDataForm) {
        addDataForm.addEventListener('submit', handleAddData);
    }

    const tableElement = document.querySelector('.data-table');
    if (tableElement) {
        loadStoredSubmissionsToTable();
        renderTable();
    }
});

function showModal(title, message, type = 'error') {
    let modal = document.getElementById('validationModal');
    if (!modal) return;

    let modalTitle = document.getElementById('modalTitle');
    let modalMessage = document.getElementById('modalMessage');

    if (modalTitle) modalTitle.textContent = title;
    if (modalMessage) modalMessage.textContent = message;

    modal.classList.remove('error', 'success');
    modal.classList.add(type, 'show');
}

function closeModal(event) {
    let modal = document.getElementById('validationModal');
    if (modal) {
        modal.classList.remove('show', 'error', 'success');
    }
}

function handleSubmit(event) {
    event.preventDefault();

    let nameField = document.getElementById('name');
    let emailField = document.getElementById('email');
    let messageField = document.getElementById('message');

    if (!nameField || !emailField || !messageField) return false;

    let name = (nameField.value || '').trim();
    let email = (emailField.value || '').trim();
    let message = (messageField.value || '').trim();

    let kotaField = document.getElementById('kota');
    if (!kotaField) return false;
    let kota = (kotaField.value || '').trim();

    if (!name || !email || !kota || !message) {
        showModal('⚠️ Form Belum Lengkap', 'Semua field harus terisi: Nama, Email, Kota, dan Pesan.', 'error');
        return false;
    }

    if (name.length < 8) {
        showModal('❌ Nama Terlalu Pendek', `Nama harus minimal 8 karakter. Saat ini: ${name.length} karakter.`, 'error');
        return false;
    }

    if (!email.includes('@civitas.ukrida.ac.id')) {
        showModal('❌ Domain Email Tidak Valid', 'Email harus menggunakan domain @civitas.ukrida.ac.id. Contoh: nama@civitas.ukrida.ac.id', 'error');
        return false;
    }

    addStoredSubmission({ nama: name, email, kota, pesan: message });
    showModal('✓ Form Berhasil Dikirim!', 'Terima kasih! Pesan Anda telah kami terima dan akan segera diproses.', 'success');

    nameField.value = '';
    emailField.value = '';
    kotaField.value = '';
    messageField.value = '';
    let displayElement = document.getElementById('name-display');
    if (displayElement) displayElement.textContent = '-';

    return false;
}

$('#toggleArtikel').click(function() {
    $('#artikel p').fadeToggle();
});

$('#toggleTable').click(function() {
    let table = $('.data-table');
    if (table.length === 0) {
        table = $('.flex-table');
    }
    table.fadeToggle();
});

$('#removeLastRow').click(function() {
    if (dataTable.length > 0) {
        dataTable.pop();
        renderTable();
    }
});
