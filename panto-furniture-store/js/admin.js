const API_URL = 'http://localhost:3000/api';

// Проверка авторизации и роли
const token = localStorage.getItem('token');
if (!token) {
	alert('Пожалуйста, войдите в аккаунт');
	location.href = 'login.html';
}

let currentProductId = null;

// Проверка роли администратора
async function checkAdminRole() {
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
			throw new Error('Ошибка проверки роли');
		}

		const user = await res.json();
		
		if (user.role !== 'ADMIN') {
			alert('У вас нет доступа к админ панели');
			location.href = 'index.html';
			return;
		}

		loadProducts();
	} catch (error) {
		console.error('Error checking admin role:', error);
		alert('Ошибка проверки доступа');
		location.href = 'index.html';
	}
}

// Загрузка товаров
async function loadProducts() {
	try {
		const res = await fetch(`${API_URL}/products`);
		
		if (!res.ok) {
			throw new Error('Ошибка загрузки товаров');
		}

		const products = await res.json();
		displayProducts(products);
	} catch (error) {
		console.error('Error loading products:', error);
		showError('Ошибка загрузки товаров');
	}
}

// Отображение товаров
function displayProducts(products) {
	const grid = document.getElementById('productsGrid');
	
	if (products.length === 0) {
		grid.innerHTML = '<p style="text-align: center; color: rgba(255,255,255,0.6); grid-column: 1/-1;">Товаров пока нет</p>';
		return;
	}

	grid.innerHTML = products.map(product => `
		<div class="product-card">
			<img src="${product.image}" alt="${product.title}" class="product-card__image">
			<h3 class="product-card__title">${product.title}</h3>
			<div class="product-card__info">
				<div class="product-card__info-item">
					<span class="product-card__label">Категория:</span>
					<span class="product-card__value">${product.category}</span>
				</div>
				<div class="product-card__info-item">
					<span class="product-card__label">Рейтинг:</span>
					<span class="product-card__value">${product.rating || 0} ⭐</span>
				</div>
			</div>
			<div class="product-card__price">$${product.price}</div>
			<div class="product-card__actions">
				<button class="btn--edit-product" onclick="editProduct('${product._id}')">Редактировать</button>
				<button class="btn--delete-product" onclick="deleteProduct('${product._id}')">Удалить</button>
			</div>
		</div>
	`).join('');
}

// Открытие модального окна для добавления товара
document.getElementById('addProductBtn').addEventListener('click', () => {
	currentProductId = null;
	document.getElementById('modalTitle').textContent = 'Добавить товар';
	document.getElementById('productForm').reset();
	document.getElementById('productModal').classList.add('active');
});

// Закрытие модального окна
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('cancelBtn').addEventListener('click', closeModal);

function closeModal() {
	document.getElementById('productModal').classList.remove('active');
	currentProductId = null;
}

// Редактирование товара
async function editProduct(productId) {
	try {
		const res = await fetch(`${API_URL}/products/${productId}`);
		
		if (!res.ok) {
			throw new Error('Ошибка загрузки товара');
		}

		const product = await res.json();
		currentProductId = productId;
		
		document.getElementById('modalTitle').textContent = 'Редактировать товар';
		document.getElementById('productTitle').value = product.title;
		document.getElementById('productPrice').value = product.price;
		document.getElementById('productCategory').value = product.category;
		document.getElementById('productImage').value = product.image;
		document.getElementById('productDescription').value = product.description || '';
		document.getElementById('productRating').value = product.rating || 0;
		
		document.getElementById('productModal').classList.add('active');
	} catch (error) {
		console.error('Error loading product:', error);
		showError('Ошибка загрузки товара');
	}
}

// Удаление товара
async function deleteProduct(productId) {
	if (!confirm('Вы уверены, что хотите удалить этот товар?')) return;

	try {
		const res = await fetch(`${API_URL}/products/${productId}`, {
			method: 'DELETE',
			headers: {
				'Authorization': 'Bearer ' + token
			}
		});

		if (!res.ok) {
			throw new Error('Ошибка удаления товара');
		}

		showSuccess('Товар успешно удален');
		loadProducts();
	} catch (error) {
		console.error('Error deleting product:', error);
		showError('Ошибка удаления товара');
	}
}

// Сохранение товара
document.getElementById('productForm').addEventListener('submit', async (e) => {
	e.preventDefault();

	const formData = {
		title: document.getElementById('productTitle').value,
		price: parseFloat(document.getElementById('productPrice').value),
		category: document.getElementById('productCategory').value,
		image: document.getElementById('productImage').value,
		description: document.getElementById('productDescription').value,
		rating: parseFloat(document.getElementById('productRating').value) || 0
	};

	try {
		let res;
		if (currentProductId) {
			// Обновление существующего товара
			res = await fetch(`${API_URL}/products/${currentProductId}`, {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json',
					'Authorization': 'Bearer ' + token
				},
				body: JSON.stringify(formData)
			});
		} else {
			// Создание нового товара
			res = await fetch(`${API_URL}/products`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'Authorization': 'Bearer ' + token
				},
				body: JSON.stringify(formData)
			});
		}

		if (!res.ok) {
			const data = await res.json();
			throw new Error(data.message || 'Ошибка сохранения товара');
		}

		showSuccess(currentProductId ? 'Товар успешно обновлен' : 'Товар успешно добавлен');
		closeModal();
		loadProducts();
	} catch (error) {
		console.error('Error saving product:', error);
		showError(error.message || 'Ошибка сохранения товара');
	}
});

// Показ сообщений
function showSuccess(message) {
	const msg = document.getElementById('successMessage');
	msg.textContent = message;
	msg.classList.add('show');
	setTimeout(() => msg.classList.remove('show'), 3000);
}

function showError(message) {
	const msg = document.getElementById('errorMessage');
	msg.textContent = message;
	msg.classList.add('show');
	setTimeout(() => msg.classList.remove('show'), 3000);
}

// Закрытие модального окна при клике вне его
document.getElementById('productModal').addEventListener('click', (e) => {
	if (e.target.id === 'productModal') {
		closeModal();
	}
});

// Экспортируем функции
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;

// Проверяем роль при загрузке страницы
checkAdminRole();
