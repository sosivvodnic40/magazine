const API_URL = 'http://localhost:3000/api';

// Проверка авторизации
const token = localStorage.getItem('token');
if (!token) {
	alert('Пожалуйста, войдите в аккаунт');
	location.href = 'login.html';
}

let userData = null;

// Загрузка профиля
async function loadProfile() {
	try {
		const res = await fetch(`${API_URL}/profile`, {
			headers: {
				'Authorization': 'Bearer ' + token
			}
		});

		if (!res.ok) {
			if (res.status === 401) {
				localStorage.removeItem('token');
				location.href = 'login.html';
				return;
			}
			throw new Error('Ошибка загрузки профиля');
		}

		userData = await res.json();
		displayProfile(userData);
		loadCartCount();
		loadOrdersCount();
	} catch (error) {
		console.error('Error loading profile:', error);
		alert('Ошибка загрузки профиля');
	}
}

// Отображение профиля
function displayProfile(user) {
	// Аватар
	const avatar = document.getElementById('profileAvatar');
	if (user.name) {
		avatar.textContent = user.name.charAt(0).toUpperCase();
	} else if (user.email) {
		avatar.textContent = user.email.charAt(0).toUpperCase();
	}

	// Имя и email
	document.getElementById('profileName').textContent = user.name || 'Без имени';
	document.getElementById('profileEmail').textContent = user.email;

	// Режим просмотра
	document.getElementById('viewName').textContent = user.name || 'Не указано';
	document.getElementById('viewEmail').textContent = user.email;
	document.getElementById('viewPhone').textContent = user.phone || 'Не указано';
	document.getElementById('viewAddress').textContent = user.address || 'Не указано';

	// Дата регистрации - количество дней
	if (user.createdAt) {
		const date = new Date(user.createdAt);
		const regDateShortEl = document.getElementById('regDateShort');
		if (regDateShortEl) {
			const now = new Date();
			const diffTime = Math.abs(now - date);
			const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
			regDateShortEl.textContent = diffDays;
		}
	}

	// Заполнение формы редактирования
	document.getElementById('inputName').value = user.name || '';
	document.getElementById('inputEmail').value = user.email;
	document.getElementById('inputPhone').value = user.phone || '';
	document.getElementById('inputAddress').value = user.address || '';
}

// Загрузка количества товаров в корзине
async function loadCartCount() {
	try {
		const res = await fetch(`${API_URL}/cart`, {
			headers: {
				'Authorization': 'Bearer ' + token
			}
		});

		if (res.ok) {
			const cart = await res.json();
			document.getElementById('cartCount').textContent = cart.length;
		}
	} catch (error) {
		console.error('Error loading cart:', error);
	}
}

// Загрузка количества заказов
async function loadOrdersCount() {
	try {
		const res = await fetch(`${API_URL}/orders`, {
			headers: {
				'Authorization': 'Bearer ' + token
			}
		});

		if (res.ok) {
			const orders = await res.json();
			document.getElementById('ordersCount').textContent = orders.length;
		}
	} catch (error) {
		console.error('Error loading orders:', error);
	}
}

// Переключение в режим редактирования
document.getElementById('editBtn').addEventListener('click', () => {
	document.getElementById('viewMode').classList.remove('active');
	document.getElementById('editMode').classList.add('active');
});

// Отмена редактирования
document.getElementById('cancelBtn').addEventListener('click', () => {
	document.getElementById('editMode').classList.remove('active');
	document.getElementById('viewMode').classList.add('active');
	// Восстанавливаем значения
	if (userData) {
		displayProfile(userData);
	}
});

// Сохранение профиля
document.getElementById('editMode').addEventListener('submit', async (e) => {
	e.preventDefault();

	const formData = {
		name: document.getElementById('inputName').value,
		phone: document.getElementById('inputPhone').value,
		address: document.getElementById('inputAddress').value
	};

	try {
		const res = await fetch(`${API_URL}/profile`, {
			method: 'PUT',
			headers: {
				'Content-Type': 'application/json',
				'Authorization': 'Bearer ' + token
			},
			body: JSON.stringify(formData)
		});

		if (!res.ok) {
			throw new Error('Ошибка обновления профиля');
		}

		userData = await res.json();
		
		// Показываем сообщение об успехе
		const successMsg = document.getElementById('successMessage');
		successMsg.classList.add('show');
		setTimeout(() => {
			successMsg.classList.remove('show');
		}, 3000);

		// Обновляем отображение
		displayProfile(userData);
		
		// Переключаемся в режим просмотра
		document.getElementById('editMode').classList.remove('active');
		document.getElementById('viewMode').classList.add('active');
	} catch (error) {
		console.error('Error updating profile:', error);
		alert('Ошибка обновления профиля');
	}
});

// Загружаем профиль при загрузке страницы
loadProfile();
