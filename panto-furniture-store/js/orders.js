const API_URL = 'http://localhost:3000/api';

// Проверка авторизации
const token = localStorage.getItem('token');
if (!token) {
	alert('Пожалуйста, войдите в аккаунт');
	location.href = 'login.html';
}

let ordersData = [];

// Загрузка заказов
async function loadOrders() {
	try {
		const res = await fetch(`${API_URL}/orders`, {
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
			throw new Error('Ошибка загрузки заказов');
		}

		ordersData = await res.json();
		displayOrders();
	} catch (error) {
		console.error('Error loading orders:', error);
		showError('Ошибка загрузки заказов');
	}
}

// Отображение заказов
function displayOrders() {
	const container = document.getElementById('ordersList');
	
	if (ordersData.length === 0) {
		container.innerHTML = `
			<div class="empty-orders">
				<div class="empty-orders__icon">📦</div>
				<div class="empty-orders__text">У вас пока нет заказов</div>
				<div class="empty-orders__subtext">Начните делать покупки, чтобы увидеть их здесь</div>
				<a href="index.html" class="shop-btn">Перейти к покупкам →</a>
			</div>
		`;
		return;
	}

	container.innerHTML = ordersData.map(order => {
		const status = order.status || 'pending';
		const statusText = getStatusText(status);
		const statusClass = getStatusClass(status);
		const date = new Date(order.createdAt).toLocaleDateString('ru-RU', {
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
		const canCancel = status === 'pending' || status === 'processing';

		return `
			<div class="order-card" data-order-id="${order._id}">
				<div class="order-header">
					<div class="order-info">
						<div class="order-number">Заказ #${order._id}</div>
						<div class="order-date">${date}</div>
						<span class="order-status ${statusClass}">${statusText}</span>
					</div>
					<div class="order-total">
						<div class="order-total-label">Сумма заказа</div>
						<div class="order-total-value">$${order.total.toFixed(2)}</div>
					</div>
				</div>
				<div class="order-items">
					${order.items.slice(0, 3).map(item => `
						<div class="order-item">
							<img src="${item.product.image}" alt="${item.product.title}" class="order-item__image">
							<div class="order-item__info">
								<div class="order-item__title">${item.product.title}</div>
								<div class="order-item__category">${item.product.category}</div>
								<div class="order-item__quantity">Количество: ${item.quantity}</div>
							</div>
							<div class="order-item__price">$${(item.product.price * item.quantity).toFixed(2)}</div>
						</div>
					`).join('')}
					${order.items.length > 3 ? `<div style="text-align: center; color: rgba(255,255,255,0.6); padding: 10px;">И еще ${order.items.length - 3} товар(ов)</div>` : ''}
				</div>
				<div class="order-actions">
					<button class="btn btn--view" onclick="viewOrder('${order._id}')">Подробнее</button>
					${canCancel ? `<button class="btn btn--cancel" onclick="cancelOrder('${order._id}')">Отменить заказ</button>` : ''}
				</div>
			</div>
		`;
	}).join('');
}

// Получение текста статуса
function getStatusText(status) {
	const statusMap = {
		'pending': 'Ожидает обработки',
		'processing': 'В обработке',
		'shipped': 'Отправлен',
		'delivered': 'Доставлен',
		'cancelled': 'Отменен'
	};
	return statusMap[status] || 'Неизвестно';
}

// Получение класса статуса
function getStatusClass(status) {
	return status;
}

// Просмотр заказа
function viewOrder(orderId) {
	const order = ordersData.find(o => o._id == orderId);
	if (!order) return;

	const modal = document.getElementById('orderModal');
	const modalTitle = document.getElementById('modalOrderNumber');
	const modalContent = document.getElementById('modalOrderContent');
	
	modalTitle.textContent = `Заказ #${order._id}`;
	
	const date = new Date(order.createdAt).toLocaleDateString('ru-RU', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		hour: '2-digit',
		minute: '2-digit'
	});
	
	const status = order.status || 'pending';
	const statusText = getStatusText(status);
	const statusClass = getStatusClass(status);
	
	modalContent.innerHTML = `
		<div style="margin-bottom: 30px;">
			<div style="color: rgba(255, 255, 255, 0.6); margin-bottom: 10px;">Дата заказа: ${date}</div>
			<span class="order-status ${statusClass}">${statusText}</span>
		</div>
		<div style="margin-bottom: 30px;">
			<h3 style="font-family: 'Playfair Display', serif; font-size: 24px; margin-bottom: 20px; color: #ffffff;">Товары в заказе</h3>
			${order.items.map(item => `
				<div class="order-item">
					<img src="${item.product.image}" alt="${item.product.title}" class="order-item__image">
					<div class="order-item__info">
						<div class="order-item__title">${item.product.title}</div>
						<div class="order-item__category">${item.product.category}</div>
						<div class="order-item__quantity">Количество: ${item.quantity}</div>
						<div style="margin-top: 10px; color: rgba(255, 255, 255, 0.7);">Цена за единицу: $${item.product.price.toFixed(2)}</div>
					</div>
					<div class="order-item__price">$${(item.product.price * item.quantity).toFixed(2)}</div>
				</div>
			`).join('')}
		</div>
		<div style="background: rgba(255, 255, 255, 0.05); border-radius: 16px; padding: 30px;">
			<div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
				<span style="color: rgba(255, 255, 255, 0.7);">Товаров:</span>
				<span style="font-weight: 600;">${order.items.reduce((sum, item) => sum + item.quantity, 0)}</span>
			</div>
			<div style="display: flex; justify-content: space-between; padding-top: 15px; border-top: 2px solid rgba(100, 181, 246, 0.3);">
				<span style="font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 600; color: #ffffff;">Итого:</span>
				<span style="font-family: 'Playfair Display', serif; font-size: 32px; font-weight: 700; color: #64b5f6;">$${order.total.toFixed(2)}</span>
			</div>
		</div>
	`;
	
	modal.classList.add('active');
}

// Отмена заказа
async function cancelOrder(orderId) {
	if (!confirm('Вы уверены, что хотите отменить этот заказ?')) return;

	try {
		const res = await fetch(`${API_URL}/orders/${orderId}/cancel`, {
			method: 'PUT',
			headers: {
				'Authorization': 'Bearer ' + token
			}
		});

		if (!res.ok) {
			const data = await res.json();
			throw new Error(data.message || 'Ошибка отмены заказа');
		}

		showSuccess('Заказ успешно отменен');
		await loadOrders();
	} catch (error) {
		console.error('Error cancelling order:', error);
		showError(error.message || 'Ошибка отмены заказа');
	}
}

// Закрытие модального окна
document.getElementById('closeModal').addEventListener('click', () => {
	document.getElementById('orderModal').classList.remove('active');
});

document.getElementById('orderModal').addEventListener('click', (e) => {
	if (e.target.id === 'orderModal') {
		document.getElementById('orderModal').classList.remove('active');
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
	setTimeout(() => msg.classList.remove('show'), 5000);
}

// Экспортируем функции
window.viewOrder = viewOrder;
window.cancelOrder = cancelOrder;

// Загружаем заказы при загрузке страницы
loadOrders();
