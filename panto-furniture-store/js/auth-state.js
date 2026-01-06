// Управление состоянием авторизации в header

async function checkAuthState() {
	const token = localStorage.getItem('token');
	const navAuth = document.getElementById('navAuth');
	const navUser = document.getElementById('navUser');
	const mobileNavAuth = document.getElementById('mobile-nav-auth');
	const mobileNavUser = document.getElementById('mobile-nav-user');

	if (token) {
		// Проверяем валидность токена (с таймаутом для быстрой загрузки)
		const checkToken = async () => {
			try {
				const controller = new AbortController();
				const timeoutId = setTimeout(() => controller.abort(), 2000); // 2 секунды таймаут

				const res = await fetch('http://localhost:3000/api/profile', {
					headers: {
						'Authorization': 'Bearer ' + token
					},
					signal: controller.signal
				});

				clearTimeout(timeoutId);

				if (res.ok) {
					const user = await res.json();
					// Токен валидный - пользователь авторизован
					showAuthenticatedUI(navAuth, navUser, mobileNavAuth, mobileNavUser);
					
					// Добавляем ссылку на админ панель, если пользователь админ
					if (user.role === 'ADMIN') {
						addAdminLink();
					}
				} else if (res.status === 401) {
					// Токен невалидный - удаляем его
					localStorage.removeItem('token');
					showUnauthenticatedUI(navAuth, navUser, mobileNavAuth, mobileNavUser);
				} else {
					// Другая ошибка - показываем как авторизованного
					showAuthenticatedUI(navAuth, navUser, mobileNavAuth, mobileNavUser);
				}
			} catch (error) {
				// Ошибка сети или таймаут - показываем как авторизованного (токен есть)
				if (error.name !== 'AbortError') {
					console.warn('Не удалось проверить токен:', error);
				}
				showAuthenticatedUI(navAuth, navUser, mobileNavAuth, mobileNavUser);
			}
		};

		// Показываем UI сразу (оптимистично), затем проверяем токен
		showAuthenticatedUI(navAuth, navUser, mobileNavAuth, mobileNavUser);
		checkToken();
	} else {
		// Пользователь не авторизован
		showUnauthenticatedUI(navAuth, navUser, mobileNavAuth, mobileNavUser);
	}
}

function addAdminLink() {
	// Добавляем ссылку на админ панель в навигацию
	const navUser = document.getElementById('navUser');
	if (navUser && !document.getElementById('adminLink')) {
		const adminLink = document.createElement('a');
		adminLink.href = 'admin.html';
		adminLink.className = 'btn btn--profile';
		adminLink.id = 'adminLink';
		adminLink.innerHTML = `
			<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M10 2L2 7V17H8V12H12V17H18V7L10 2Z" fill="currentColor"/>
			</svg>
			Админ
		`;
		navUser.insertBefore(adminLink, navUser.querySelector('#logoutBtn'));
	}
}

function showAuthenticatedUI(navAuth, navUser, mobileNavAuth, mobileNavUser) {
	if (navAuth) navAuth.style.display = 'none';
	if (navUser) navUser.style.display = 'flex';
	if (mobileNavAuth) mobileNavAuth.style.display = 'none';
	if (mobileNavUser) mobileNavUser.style.display = 'block';
}

function showUnauthenticatedUI(navAuth, navUser, mobileNavAuth, mobileNavUser) {
	if (navAuth) navAuth.style.display = 'flex';
	if (navUser) navUser.style.display = 'none';
	if (mobileNavAuth) mobileNavAuth.style.display = 'block';
	if (mobileNavUser) mobileNavUser.style.display = 'none';
}

// Кнопка выхода
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
	logoutBtn.addEventListener('click', () => {
		if (confirm('Вы уверены, что хотите выйти?')) {
			localStorage.removeItem('token');
			checkAuthState();
			location.href = 'index.html';
		}
	});
}

// Кнопка выхода в мобильном меню
const mobileLogoutBtn = document.getElementById('mobile-logout-btn');
if (mobileLogoutBtn) {
	mobileLogoutBtn.addEventListener('click', () => {
		if (confirm('Вы уверены, что хотите выйти?')) {
			localStorage.removeItem('token');
			checkAuthState();
			// Закрываем мобильное меню
			const mobileNav = document.getElementById('mobile-nav');
			if (mobileNav) {
				mobileNav.classList.remove('mobile-nav-wrapper--open');
			}
			location.href = 'index.html';
		}
	});
}

// Проверяем состояние при загрузке страницы
checkAuthState();

// Экспортируем функцию для использования в других скриптах
window.checkAuthState = checkAuthState;
