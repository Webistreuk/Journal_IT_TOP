document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('createForm');
    const fileInput = document.getElementById('id_file');
    const dateInput = document.getElementById('id_date_final');
    const groupSelect = document.getElementById('id_group');
    const subjectSelect = document.getElementById('id_subject');
    const commentTextarea = document.getElementById('id_comment');

    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;

    form.addEventListener('submit', function(e) {
        let hasError = false;
        let errorMessage = '';

        if (!groupSelect.value) {
            hasError = true;
            errorMessage = 'Выберите группу';
            groupSelect.style.borderColor = 'var(--danger)';
        }

        if (!subjectSelect.value) {
            hasError = true;
            errorMessage = 'Выберите предмет';
            subjectSelect.style.borderColor = 'var(--danger)';
        }

        if (!fileInput.files.length) {
            hasError = true;
            errorMessage = 'Прикрепите файл с заданием';
            fileInput.style.borderColor = 'var(--danger)';
        } else {
            const file = fileInput.files[0];
            const maxSize = 20 * 1024 * 1024;
            if (file.size > maxSize) {
                hasError = true;
                errorMessage = 'Файл не должен превышать 20MB';
                fileInput.style.borderColor = 'var(--danger)';
            }
        }

        if (!commentTextarea.value.trim()) {
            hasError = true;
            errorMessage = 'Напишите комментарий к заданию';
            commentTextarea.style.borderColor = 'var(--danger)';
        }

        if (!dateInput.value) {
            hasError = true;
            errorMessage = 'Укажите срок сдачи';
            dateInput.style.borderColor = 'var(--danger)';
        } else if (dateInput.value < today) {
            hasError = true;
            errorMessage = 'Срок сдачи не может быть в прошлом';
            dateInput.style.borderColor = 'var(--danger)';
        }

        if (hasError) {
            e.preventDefault();
            alert(errorMessage);
        }
    });

    groupSelect.addEventListener('change', function() {
        this.style.borderColor = 'var(--border-strong)';
    });

    subjectSelect.addEventListener('change', function() {
        this.style.borderColor = 'var(--border-strong)';
    });

    fileInput.addEventListener('change', function() {
        this.style.borderColor = 'var(--border-strong)';
    });

    commentTextarea.addEventListener('input', function() {
        this.style.borderColor = 'var(--border-strong)';
    });

    dateInput.addEventListener('change', function() {
        this.style.borderColor = 'var(--border-strong)';
    });
});