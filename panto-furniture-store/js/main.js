/* ===============================
   INFO DOTS
=============================== */
const infoBtns = document.querySelectorAll('.info-dot');
const infoHints = document.querySelectorAll('.info-hint');

infoBtns.forEach(btn => {
	btn.addEventListener('click', e => {
		e.stopPropagation();
		infoHints.forEach(h => h.classList.add('none'));
		btn.parentNode.querySelector('.info-hint').classList.toggle('none');
	});
});

document.addEventListener('click', () => {
	infoHints.forEach(h => h.classList.add('none'));
});

infoHints.forEach(h => h.addEventListener('click', e => e.stopPropagation()));

/* ===============================
   SWIPER
=============================== */
const swiper = new Swiper('.swiper', {
	slidesPerView: 1,
	spaceBetween: 42,
	breakpoints: {
		600: { slidesPerView: 2 },
		920: { slidesPerView: 3 },
		1230: { slidesPerView: 4 },
	},
	navigation: {
		nextEl: '#sliderNext',
		prevEl: '#sliderPrev',
	},
});

/* ===============================
   MOBILE NAV
=============================== */
const mobileNav = document.querySelector('#mobile-nav');
document.querySelector('#open-mobile-nav-btn').onclick = () =>
	mobileNav.classList.add('mobile-nav-wrapper--open');
document.querySelector('#close-mobile-nav-btn').onclick = () =>
	mobileNav.classList.remove('mobile-nav-wrapper--open');

/* ===============================
   LOAD PRODUCTS FROM BACKEND
=============================== */
const wrapper = document.querySelector('.swiper-wrapper');

async function loadProducts() {
	try {
		const res = await fetch('http://localhost:3000/api/products');
		
		if (!res.ok) {
			throw new Error('Failed to load products');
		}
		
		const products = await res.json();

		if (!wrapper) return;

		wrapper.innerHTML = '';

		if (products.length === 0) {
			wrapper.innerHTML = '<p style="text-align: center; padding: 40px;">No products available</p>';
			return;
		}

		products.forEach(p => {
			wrapper.insertAdjacentHTML('beforeend', `
				<article data-tab-value="${p.category}" class="card swiper-slide">
					<div class="card__photo">
						<img src="${p.image}" class="card__img" alt="${p.title}">
					</div>

					<div class="card__desc">
						<a href="#!" class="card__category">${getCategoryName(p.category)}</a>
						<h3 class="card__title">${p.title}</h3>
						<div class="card__footer">
							<div class="card__price">${p.price} ₸</div>
							<button class="card__btn" data-id="${p._id}">
								В корзину
								<img src="./img/icons/plus.svg" alt="Add">
							</button>
						</div>
					</div>
				</article>
			`);
		});

		swiper.update();
	} catch (error) {
		console.error('Error loading products:', error);
		if (wrapper) {
			wrapper.innerHTML = '<p style="text-align: center; padding: 40px; color: red;">Ошибка загрузки товаров. Попробуйте позже.</p>';
		}
	}
}

// Функция для получения названия категории
function getCategoryName(category) {
	const categories = {
		'leotard': 'Купальник'
	};
	return categories[category] || category;
}

loadProducts();

// Проверяем состояние авторизации после загрузки страницы
if (window.checkAuthState) {
	// Небольшая задержка, чтобы убедиться, что все элементы загружены
	setTimeout(() => {
		window.checkAuthState();
	}, 100);
}

/* ===============================
   ADD TO CART
=============================== */
document.addEventListener('click', async e => {
	const btn = e.target.closest('.card__btn');
	if (!btn) return;

	const token = localStorage.getItem('token');
	if (!token) {
		alert('Войдите в аккаунт');
		window.location.href = 'register.html';
		return;
	}

	try {
		const res = await fetch('http://localhost:3000/api/cart/add', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'Authorization': 'Bearer ' + token
			},
			body: JSON.stringify({ productId: btn.dataset.id })
		});

		if (!res.ok) {
			const data = await res.json();
			throw new Error(data.message || 'Failed to add to cart');
		}

		alert('Добавлено в корзину');
		updateCartCount();
	} catch (error) {
		console.error('Error adding to cart:', error);
		alert(error.message || 'Ошибка при добавлении в корзину');
	}
});

// Обновление счетчика корзины
async function updateCartCount() {
	const token = localStorage.getItem('token');
	if (!token) return;

	try {
		const res = await fetch('http://localhost:3000/api/cart', {
			headers: {
				'Authorization': 'Bearer ' + token
			}
		});

		if (res.ok) {
			const cart = await res.json();
			const count = cart.reduce((sum, item) => sum + item.quantity, 0);
			const cartCountEl = document.getElementById('headerCartCount');
			if (cartCountEl) {
				cartCountEl.textContent = count;
			}
			// Также обновляем в мобильном меню
			const mobileCartCount = document.querySelector('.mobile-nav .cart__count');
			if (mobileCartCount) {
				mobileCartCount.textContent = count;
			}
		}
	} catch (error) {
		console.error('Error updating cart count:', error);
	}
}

// Загружаем счетчик корзины при загрузке страницы
if (localStorage.getItem('token')) {
	setTimeout(updateCartCount, 500);
}
