import { ref, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { useMainData } from "../../stores/mainData";

export function useInactivity(timeout = 10000) {
  // 10 секунд по умолчанию
  const isInactive = ref(false);
  const route = useRoute();

  let inactivityTimer = null;
  let lastActivity = Date.now();

  // Сбрасываем таймер неактивности
  const resetInactivityTimer = () => {
    lastActivity = Date.now();
    isInactive.value = false;

    if (inactivityTimer) {
      clearTimeout(inactivityTimer);
    }
    // alert(useMainData().language);
    // На экране приветствия не отслеживаем неактивность
    if (!useMainData().language) {
      return;
    }

    inactivityTimer = setTimeout(() => {
      isInactive.value = true;
    }, timeout);
  };

  // Обработка активности пользователя
  const handleUserActivity = () => {
    try {
      // Защита от слишком частых вызовов
      const now = Date.now();
      if (now - lastActivity > 100) {
        // 100ms дебаунс
        resetInactivityTimer();
      }
    } catch (error) {
      console.error("Ошибка обработки активности:", error);
    }
  };

  // Запускаем отслеживание
  const startTracking = () => {
    // События которые считаем активностью
    const events = [
      "mousedown",
      "mousemove",
      "keypress",
      "scroll",
      "touchstart",
      "touchmove",
      "click",
    ];

    try {
      events.forEach((event) => {
        document.addEventListener(event, handleUserActivity, true);
      });

      // Запускаем таймер
      resetInactivityTimer();
    } catch (error) {
      console.error("Ошибка запуска отслеживания:", error);
    }
  };

  // Останавливаем отслеживание
  const stopTracking = () => {
    const events = [
      "mousedown",
      "mousemove",
      "keypress",
      "scroll",
      "touchstart",
      "touchmove",
      "click",
    ];

    try {
      events.forEach((event) => {
        document.removeEventListener(event, handleUserActivity, true);
      });

      if (inactivityTimer) {
        clearTimeout(inactivityTimer);
        inactivityTimer = null;
      }
    } catch (error) {
      console.error("Ошибка остановки отслеживания:", error);
    }
  };

  // Ручной сброс неактивности
  const resetInactivity = () => {
    isInactive.value = false;
    resetInactivityTimer();
  };

  // Запускаем при монтировании
  onMounted(() => {
    startTracking();
  });

  // Останавливаем при размонтировании
  onUnmounted(() => {
    stopTracking();
  });

  return {
    isInactive,
    resetInactivity,
    startTracking,
    resetInactivityTimer,
  };
}
