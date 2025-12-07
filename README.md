CALLBACK HELL → ASYNC/AWAIT: Рефакторинг асинхронного JavaScript
О проекте
Практический проект по рефакторингу асинхронного JavaScript кода. Демонстрирует переход от классического "ада колбэков" (Callback Hell) к современному подходу с использованием async/await и промисов.

Цель проекта

Продемонстрировать рефакторинг в чистый асинхронный код

Сравнить производительность разных подходов

Научиться правильно использовать Promise.allSettled() и обработку ошибок

Пример рефакторинга
До (Callback Hell)
javascript
authenticateUser(userId, (authError, authData) => {
    fetchUserProfile(authData.token, (profileError, profileData) => {
        fetchNotifications(authData.userId, (notifError, notifications) => {
            fetchFriends(authData.userId, (friendsError, friends) => {
                // Обработка результатов...
            });
        });
    });
});

После (Async/Await)
javascript
const authData = await authenticateUserPromise(userId);
const profileData = await fetchUserProfile(authData.token);
const [notifications, friends] = await Promise.allSettled([
    fetchNotifications(authData.userId),
    fetchFriends(authData.userId)
]);

Результаты
Читаемость: Улучшена с глубокой вложенности к линейному коду
Производительность: Ускорено с ~4.5с до ~3.7с за счёт параллельных операций
Обработка ошибок: Централизована в едином try/catch блоке
Поддерживаемость: Код стал проще для расширения и отладки