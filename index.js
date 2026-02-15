    document.addEventListener('DOMContentLoaded', () => {
        const loadBtn = document.querySelector(".load-btn");
        const cleanBtn = document.querySelector(".clean-btn");
        const postsContainer = document.getElementById("posts-container");

        // Защита: если элементы не найдены, ничего не делаем
        if (!postsContainer) {
          console.error('Не найден элемент #posts-container в DOM. Убедитесь, что index.js подключён правильно.');
          return;
        }

        const fetchData = () => {
          // Показываем индикатор загрузки
          postsContainer.innerHTML = '<p class="loading">Загружаем картинки...</p>';
          fetch("https://dog.ceo/api/breeds/image/random/20")
            .then((response) => {
              if (!response.ok) {
                throw new Error(`Ошибка HTTP: ${response.status}`);
              }
              return response.json();
            })
            .then((data) => {
              // Проверяем, что ответ содержит массив изображений
              if (!data.message || !Array.isArray(data.message)) {
                throw new Error("Некорректный ответ от сервера: отсутствует массив изображений");
              }

              // Очищаем контейнер
              postsContainer.innerHTML = "";

              // Создаём и добавляем каждую картинку
              data.message.forEach((url, index) => {
                const postElement = document.createElement("div");
                postElement.classList.add("post");

                const img = document.createElement("img");
                img.src = url;
                img.alt = "Собака";
                img.loading = "lazy"; // Ленивая загрузка

                // Обработчик ошибки загрузки
                img.onerror = () => {
                  img.style.display = "none";
                  const errorMsg = document.createElement("p");
                  errorMsg.className = "error-message";
                  errorMsg.textContent = "Не удалось загрузить изображение";
                  postElement.appendChild(errorMsg);
                };

                postElement.appendChild(img);
                postsContainer.appendChild(postElement);
              });
            })
            .catch((error) => {
              console.error("Ошибка при загрузке:", error);
              postsContainer.innerHTML = `
                <p class="error-message">
                  Произошла ошибка: ${error.message}<br>
                  Попробуйте обновить страницу или проверить подключение к интернету.
                </p>
              `;
            });
        };

        const cleanData = () => {
          postsContainer.innerHTML = "";
        };

        // Назначаем обработчики событий (если кнопки есть)
        if (loadBtn) loadBtn.addEventListener("click", fetchData);
        if (cleanBtn) cleanBtn.addEventListener("click", cleanData);
    });