const API_URL = 'http://localhost:3000/api';

// Проверка авторизации
const token = localStorage.getItem('token');
if (!token) {
	alert('Пожалуйста, войдите в аккаунт');
	location.href = 'login.html';
}

let cartData = [];

// Загрузка корзины
async function loadCart() {
	try {
		const res = await fetch(`${API_URL}/cart`, {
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
			throw new Error('Ошибка загрузки корзины');
		}

		cartData = await res.json();
		displayCart();
		updateSummary();
	} catch (error) {
		console.error('Error loading cart:', error);
		alert('Ошибка загрузки корзины');
	}
}

// Отображение корзины
function displayCart() {
	const container = document.getElementById('cartItems');
	
	if (cartData.length === 0) {
		container.innerHTML = `
			<div class="empty-cart">
				<div class="empty-cart__icon">🛒</div>
				<div class="empty-cart__text">Корзина пуста</div>
				<div class="empty-cart__subtext">Добавьте товары из каталога</div>
				<a href="index.html" class="shop-btn">Перейти к покупкам →</a>
			</div>
		`;
		return;
	}

	container.innerHTML = cartData.map(item => `
		<div class="cart-item" data-product-id="${item.product._id}">
			<img src="${item.product.image}" alt="${item.product.title}" class="cart-item__image">
			<div class="cart-item__info">
				<div class="cart-item__category">${item.product.category}</div>
				<h3 class="cart-item__title">${item.product.title}</h3>
				<div class="cart-item__footer">
					<div class="cart-item__price">$${item.product.price}</div>
					<div class="cart-item__quantity">
						<button class="quantity-btn" onclick="updateQuantity('${item.product._id}', ${item.quantity - 1})">−</button>
						<span class="quantity-value">${item.quantity}</span>
						<button class="quantity-btn" onclick="updateQuantity('${item.product._id}', ${item.quantity + 1})">+</button>
					</div>
					<button class="remove-btn" onclick="removeFromCart('${item.product._id}')">Удалить</button>
				</div>
			</div>
		</div>
	`).join('');
}

// Обновление количества
async function updateQuantity(productId, newQuantity) {
	if (newQuantity < 1) {
		removeFromCart(productId);
		return;
	}

	try {
		// Удаляем товар и добавляем с новым количеством
		await fetch(`${API_URL}/cart/remove`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'Authorization': 'Bearer ' + token
			},
			body: JSON.stringify({ productId })
		});

		// Добавляем нужное количество раз
		for (let i = 0; i < newQuantity; i++) {
			await fetch(`${API_URL}/cart/add`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'Authorization': 'Bearer ' + token
				},
				body: JSON.stringify({ productId })
			});
		}

		await loadCart();
	} catch (error) {
		console.error('Error updating quantity:', error);
		alert('Ошибка обновления количества');
	}
}

// Удаление из корзины
async function removeFromCart(productId) {
	if (!confirm('Удалить товар из корзины?')) return;

	try {
		const res = await fetch(`${API_URL}/cart/remove`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'Authorization': 'Bearer ' + token
			},
			body: JSON.stringify({ productId })
		});

		if (!res.ok) {
			throw new Error('Ошибка удаления товара');
		}

		await loadCart();
		updateCartCount();
	} catch (error) {
		console.error('Error removing from cart:', error);
		alert('Ошибка удаления товара');
	}
}

// Обновление итогов
function updateSummary() {
	const itemsCount = cartData.reduce((sum, item) => sum + item.quantity, 0);
	const total = cartData.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

	document.getElementById('itemsCount').textContent = itemsCount;
	document.getElementById('subtotal').textContent = `$${total.toFixed(2)}`;
	document.getElementById('total').textContent = `$${total.toFixed(2)}`;

	const checkoutBtn = document.getElementById('checkoutBtn');
	if (cartData.length === 0) {
		checkoutBtn.style.pointerEvents = 'none';
		checkoutBtn.style.opacity = '0.5';
	} else {
		checkoutBtn.style.pointerEvents = 'auto';
		checkoutBtn.style.opacity = '1';
	}
}

// Кнопка оформления заказа теперь ведет на страницу checkout.html

// Обновление счетчика корзины в header
function updateCartCount() {
	if (window.checkAuthState) {
		// Обновляем счетчик на главной странице
		const cartCountEl = document.querySelector('.cart__count');
		if (cartCountEl) {
			const count = cartData.reduce((sum, item) => sum + item.quantity, 0);
			cartCountEl.textContent = count;
		}
	}
}

// Загружаем корзину при загрузке страницы
loadCart();

// Экспортируем функции для использования в HTML
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
