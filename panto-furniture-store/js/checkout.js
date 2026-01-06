const API_URL = 'http://localhost:3000/api';

// Проверка авторизации
const token = localStorage.getItem('token');
if (!token) {
	alert('Пожалуйста, войдите в аккаунт');
	location.href = 'login.html';
}

let cartData = [];
let currentStep = 1;
let orderData = {
	delivery: {},
	payment: {},
	items: []
};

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
		
		if (cartData.length === 0) {
			alert('Корзина пуста');
			location.href = 'cart.html';
			return;
		}

		orderData.items = cartData;
		displaySummary();
		loadUserProfile();
	} catch (error) {
		console.error('Error loading cart:', error);
		showError('Ошибка загрузки корзины');
	}
}

// Загрузка профиля пользователя
async function loadUserProfile() {
	try {
		const res = await fetch(`${API_URL}/profile`, {
			headers: {
				'Authorization': 'Bearer ' + token
			}
		});

		if (res.ok) {
			const user = await res.json();
			// Заполняем форму данными из профиля
			if (user.name) document.getElementById('fullName').value = user.name;
			if (user.phone) document.getElementById('phone').value = user.phone;
			if (user.email) document.getElementById('email').value = user.email;
			if (user.address) document.getElementById('address').value = user.address;
		}
	} catch (error) {
		console.error('Error loading profile:', error);
	}
}

// Отображение итогов
function displaySummary() {
	const itemsContainer = document.getElementById('summaryItems');
	const itemsCount = cartData.reduce((sum, item) => sum + item.quantity, 0);
	const subtotal = cartData.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
	const delivery = 10; // Фиксированная стоимость доставки
	const total = subtotal + delivery;

	itemsContainer.innerHTML = cartData.map(item => `
		<div class="summary-item">
			<div class="summary-item__info">
				<div class="summary-item__title">${item.product.title}</div>
				<div class="summary-item__quantity">Количество: ${item.quantity}</div>
			</div>
			<div class="summary-item__price">$${(item.product.price * item.quantity).toFixed(2)}</div>
		</div>
	`).join('');

	document.getElementById('summaryItemsCount').textContent = itemsCount;
	document.getElementById('summaryDelivery').textContent = `$${delivery.toFixed(2)}`;
	document.getElementById('summaryTotal').textContent = `$${total.toFixed(2)}`;
}

// Переход к следующему шагу
function nextStep() {
	if (currentStep === 1) {
		// Валидация формы доставки
		const form = document.getElementById('deliveryForm');
		if (!form.checkValidity()) {
			form.reportValidity();
			return;
		}

		// Сохраняем данные доставки
		orderData.delivery = {
			fullName: document.getElementById('fullName').value,
			phone: document.getElementById('phone').value,
			email: document.getElementById('email').value,
			country: document.getElementById('country').value,
			city: document.getElementById('city').value,
			address: document.getElementById('address').value,
			postalCode: document.getElementById('postalCode').value,
			comment: document.getElementById('comment').value
		};
	} else if (currentStep === 2) {
		// Валидация способа оплаты
		const paymentMethod = document.querySelector('input[name="payment"]:checked');
		if (!paymentMethod) {
			showError('Выберите способ оплаты');
			return;
		}

		orderData.payment = {
			method: paymentMethod.value
		};

		// Если выбрана карта, проверяем данные карты
		if (paymentMethod.value === 'card') {
			const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
			const cardExpiry = document.getElementById('cardExpiry').value;
			const cardCVV = document.getElementById('cardCVV').value;
			const cardName = document.getElementById('cardName').value;

			if (!cardNumber || !cardExpiry || !cardCVV || !cardName) {
				showError('Заполните все данные карты');
				return;
			}

			if (cardNumber.length < 16) {
				showError('Номер карты должен содержать 16 цифр');
				return;
			}

			orderData.payment.card = {
				number: cardNumber,
				expiry: cardExpiry,
				cvv: cardCVV,
				name: cardName
			};
		}

		// Показываем обзор заказа
		displayOrderReview();
	}

	// Переходим к следующему шагу
	currentStep++;
	updateSteps();
}

// Переход к предыдущему шагу
function prevStep() {
	if (currentStep > 1) {
		currentStep--;
		updateSteps();
	}
}

// Обновление отображения шагов
function updateSteps() {
	// Обновляем шаги
	document.querySelectorAll('.step').forEach((step, index) => {
		const stepNum = index + 1;
		step.classList.remove('active', 'completed');
		
		if (stepNum < currentStep) {
			step.classList.add('completed');
		} else if (stepNum === currentStep) {
			step.classList.add('active');
		}
	});

	// Показываем соответствующий раздел
	document.querySelectorAll('.checkout-form-section').forEach((section, index) => {
		section.classList.remove('active');
		if (index + 1 === currentStep) {
			section.classList.add('active');
		}
	});
}

// Выбор способа оплаты
function selectPayment(method) {
	document.querySelectorAll('.payment-method').forEach(el => {
		el.classList.remove('selected');
	});

	event.currentTarget.classList.add('selected');

	// Показываем/скрываем поля для карты
	const cardDetails = document.getElementById('cardDetails');
	if (method === 'card') {
		cardDetails.style.display = 'block';
	} else {
		cardDetails.style.display = 'none';
	}
}

// Форматирование номера карты
document.getElementById('cardNumber')?.addEventListener('input', (e) => {
	let value = e.target.value.replace(/\s/g, '');
	if (value.length > 16) value = value.slice(0, 16);
	value = value.replace(/(.{4})/g, '$1 ').trim();
	e.target.value = value;
});

// Форматирование срока действия карты
document.getElementById('cardExpiry')?.addEventListener('input', (e) => {
	let value = e.target.value.replace(/\D/g, '');
	if (value.length >= 2) {
		value = value.slice(0, 2) + '/' + value.slice(2, 4);
	}
	e.target.value = value;
});

// Форматирование CVV
document.getElementById('cardCVV')?.addEventListener('input', (e) => {
	e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
});

// Отображение обзора заказа
function displayOrderReview() {
	const reviewContainer = document.getElementById('orderReview');
	const subtotal = cartData.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
	const delivery = 10;
	const total = subtotal + delivery;

	reviewContainer.innerHTML = `
		<div style="background: rgba(255, 255, 255, 0.05); border-radius: 16px; padding: 30px; margin-bottom: 30px;">
			<h3 style="font-family: 'Playfair Display', serif; font-size: 24px; margin-bottom: 20px; color: #ffffff;">Адрес доставки</h3>
			<div style="color: rgba(255, 255, 255, 0.8); line-height: 1.8;">
				<div><strong>${orderData.delivery.fullName}</strong></div>
				<div>${orderData.delivery.phone}</div>
				<div>${orderData.delivery.email}</div>
				<div>${orderData.delivery.country}, ${orderData.delivery.city}</div>
				<div>${orderData.delivery.address}</div>
				${orderData.delivery.postalCode ? `<div>Индекс: ${orderData.delivery.postalCode}</div>` : ''}
			</div>
		</div>
		<div style="background: rgba(255, 255, 255, 0.05); border-radius: 16px; padding: 30px; margin-bottom: 30px;">
			<h3 style="font-family: 'Playfair Display', serif; font-size: 24px; margin-bottom: 20px; color: #ffffff;">Способ оплаты</h3>
			<div style="color: rgba(255, 255, 255, 0.8);">
				${orderData.payment.method === 'card' ? '💳 Банковская карта' : ''}
				${orderData.payment.method === 'cash' ? '💵 Наличными при получении' : ''}
				${orderData.payment.method === 'online' ? '🌐 Онлайн платеж' : ''}
			</div>
		</div>
		<div style="background: rgba(255, 255, 255, 0.05); border-radius: 16px; padding: 30px;">
			<h3 style="font-family: 'Playfair Display', serif; font-size: 24px; margin-bottom: 20px; color: #ffffff;">Товары</h3>
			${cartData.map(item => `
				<div style="display: flex; justify-content: space-between; padding: 15px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.1);">
					<div>
						<div style="font-weight: 500;">${item.product.title}</div>
						<div style="font-size: 14px; color: rgba(255, 255, 255, 0.6);">x${item.quantity}</div>
					</div>
					<div style="font-weight: 600; color: #64b5f6;">$${(item.product.price * item.quantity).toFixed(2)}</div>
				</div>
			`).join('')}
			<div style="margin-top: 20px; padding-top: 20px; border-top: 2px solid rgba(100, 181, 246, 0.3);">
				<div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
					<span>Товары:</span>
					<span>$${subtotal.toFixed(2)}</span>
				</div>
				<div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
					<span>Доставка:</span>
					<span>$${delivery.toFixed(2)}</span>
				</div>
				<div style="display: flex; justify-content: space-between; font-size: 20px; font-weight: 600; color: #64b5f6;">
					<span>Итого:</span>
					<span>$${total.toFixed(2)}</span>
				</div>
			</div>
		</div>
	`;
}

// Оформление заказа
async function submitOrder() {
	const btn = document.querySelector('#step3 .btn--submit');
	btn.disabled = true;
	btn.textContent = 'Оформление...';

	try {
		const res = await fetch(`${API_URL}/orders`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'Authorization': 'Bearer ' + token
			}
		});

		if (!res.ok) {
			const data = await res.json();
			throw new Error(data.message || 'Ошибка оформления заказа');
		}

		const order = await res.json();
		
		// Переходим к шагу подтверждения
		currentStep = 4;
		updateSteps();
		document.getElementById('step4').style.display = 'block';
		document.getElementById('step4').classList.add('active');
		
		// Обновляем счетчик корзины
		if (window.updateCartCount) {
			updateCartCount();
		}
	} catch (error) {
		console.error('Error creating order:', error);
		showError(error.message || 'Ошибка оформления заказа');
		btn.disabled = false;
		btn.textContent = 'Подтвердить заказ →';
	}
}

// Показ ошибки
function showError(message) {
	const errorEl = document.getElementById('errorMessage');
	errorEl.textContent = message;
	errorEl.classList.add('show');
	setTimeout(() => errorEl.classList.remove('show'), 5000);
}

// Переход в корзину
function goToCart() {
	location.href = 'cart.html';
}

// Загружаем корзину при загрузке страницы
loadCart();
