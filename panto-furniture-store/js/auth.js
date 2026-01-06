const form = document.querySelector('#registerForm');

if (form) {
	form.addEventListener('submit', async e => {
		e.preventDefault();

		const formData = Object.fromEntries(new FormData(form));

		try {
			const res = await fetch('http://localhost:3000/api/auth/register', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(formData)
			});

			const data = await res.json();

			if (!res.ok) {
				alert(data.message || 'Ошибка регистрации');
				return;
			}

			localStorage.setItem('token', data.token);
			alert('Аккаунт создан');
			
			// Обновляем состояние авторизации если функция доступна
			if (window.checkAuthState) {
				window.checkAuthState();
			}
			
			location.href = 'index.html';
		} catch (error) {
			console.error('Error:', error);
			alert('Ошибка подключения к серверу');
		}
	});
}
