console.log('начало работы приложения');

// 1. Оборачиваем callback-функции в Promise
// 1. Симуляция аутентификации пользователя

function authenticateUserPromise(userId) {
    return new Promise((resolve, reject) => {
        console.log(`начинаем аутентификацию пользователя ${userId}...`);
        setTimeout(() => {
            if (Math.random() < 0.05) { // вероятность ошибки 0.05%
                reject (new Error('Ошибка аутентификации: неверные учетные данные'));
                return;
            }
            const token = `JWT_TOKEN_${userId}_${Date.now()}`;
            console.log(`✅ Аутентификация завершена. Токен: ${token.substring(0, 20)}...`);
            resolve({ userId, token });
        }, 1500);
    });
}

// authenticateUserPromise("user123").then(r => console.log("Работает!", r))

// 2. Загрузка профиля пользователя (Promise)
// 2. Симуляция загрузки профиля пользователя

function fetchUserProfile(token) {
    return new Promise((resolve, reject) => {
        console.log(`📋 Загружаем профиль пользователя...`);
        setTimeout(() => {
            if (Math.random() < 0.03) { // вероятность ошибки 0.03%
                reject (new Error('Профиль не найден'));
                return;
            }
            const profile = {
                name: "Вася", 
                email: "vasya@example.com",
                avatar: "https://api.example.com/avatars/vasya.jpg",
                setting: { theme: "dark", language: "ru" }
            };
            console.log(`✅ Профиль загружен: ${profile.name}`);
            resolve({ token, profile });
        }, 1200);
    });
}

// fetchUserProfile("test").then(r => console.log("Работает!", r))

// 3. Загрузка уведомлений (Promise)
// 3. Симуляция загрузки уведомлений (параллельно с другими операциями)

function fetchNotifications(userId) {
    return new Promise((resolve, reject) => { // успех/ошибка.
        console.log(`Загружаем уведомление...`);
        setTimeout(() => {
            const notifications = [ //  уведомления
                { id: 1, text: "Новое сообщение", read: false }, 
                { id: 2, text: "Обновление системы", read: true}, 
                { id: 3, text: "Друг онлайн", read: false }, 
            ];
            console.log(`✅ Уведомлений загружено: ${notifications.length}`);
            resolve(notifications);
        }, 800);
    });
}

// fetchNotifications("test").then(r => console.log("Работает!", r))

// 4. Загрузка друзей (Promise)
// 4. Симуляция загрузки друзей

function fetchFriends(userId) {
    return new Promise((resolve, reject) => {
        console.log(`Загружаем друзей...`);
        setTimeout(() => {
            const friends = [
                { id: 101, name: "Анна" },
                { id: 102, name: "Петя" },
                { id: 103, name: "Маша" }
            ];
            console.log(`✅ Друзей загружено: ${friends.length}`);
            resolve(friends);
        }, 1000);
    });
}

// fetchFriends("test").then(r => console.log("Работает!", r))

// ASYNC/AWAIT РЕФАКТОРИНГ

async function initializeAppAsync(userId) {
    console.log('\n=== РЕЖИМ ASYNC/AWAIT (рефакторинг)');

    try {
        // 1. Аутентификация (последовательная операция)
        const authData = await authenticateUserPromise(userId);     

        // 2. Загрузка профиля (последовательная)
        const profileData = await fetchUserProfile(authData.token);

        // 3. ПАРАЛЛЕЛЬНАЯ загрузка уведомлений и друзей
        const [ notifications, friends ] = await Promise.allSettled([ // статический метод Promise, который ждет завершения всех переданных промисов
            fetchNotifications(authData.userId),
            fetchFriends(authData.userId)
        ]);
        
        // Обработка результатов параллельных операций
        const notificationsData = notifications.status === 'fulfilled' ? notifications.value : null;
        const friendsData = friends.status === 'fulfilled' ? friends.value : null;
        
        // Логирование ошибок, если они были
        if (notifications.status === 'rejected') {
            console.warn('⚠️ Уведомления не загрузились:', notifications.reason.message);
        }
        
        if (friends.status === 'rejected') {
            console.warn('⚠️ Друзья не загрузились:', friends.reason.message);
        }

        // 4. Вывод результатов
        console.log('\n🎉 Приложение инициализировано (async/await)!');
        console.log('📊 Итоговые данные:');
        console.log('👤 Пользователь:', profileData.profile.name);
        console.log('📧 Email:', profileData.profile.email);
        console.log('🔔 Уведомлений:', notificationsData ? notificationsData.length : 0);
        console.log('👥 Друзей:', friendsData ? friendsData.length : 0);

        return { profileData, notificationsData, friendsData };

    } catch (error) {
         // Единая точка обработки ошибок
        console.log('\n ❌ Критическая ошибка инициализации:', error.message);
        // Можно добавить отправку ошибки в мониторинг
        // sendErrorToMonitoring(error);
        throw error; // Пробрасываем ошибку дальше при необходимости
    };
}

// 🔄 Вспомогательная функция для запуска с таймером
async function runWithTimer() {
    console.time('🕒 Время выполнения async/await');
    try {
        await initializeAppAsync(123); 
    } finally {
        console.timeEnd('🕒 Время выполнения async/await');
    }
}

runWithTimer();