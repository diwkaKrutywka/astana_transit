<template>
  <teleport to="body">
    <transition name="modal">
      <div v-if="isVisible" class="fixed inset-0 z-50 flex items-center justify-center">
        <!-- Затемненный фон -->
        <div class="absolute inset-0 bg-black bg-opacity-50"></div>

        <!-- Окно предупреждения -->
        <div class="relative bg-white rounded-3xl p-12 max-w-lg w-full mx-8 shadow-2xl">
          <!-- Иконка -->
          <div class="mb-8 flex justify-center">
            <div class="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center">
              <svg class="w-12 h-12 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>

          <!-- Заголовок -->
          <h2 class="text-3xl font-bold text-center text-gray-800 mb-4">
            {{ translations[store.language].title }}
          </h2>

          <!-- Сообщение -->
          <p class="text-xl text-center text-gray-600 mb-8">
            {{ translations[store.language].message }}
          </p>

          <!-- Таймер -->
          <div class="mb-8 text-center">
            <div class="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full">
              <span class="text-4xl font-bold text-[#0077B6]">{{ timeRemaining }}</span>
            </div>
          </div>

          <!-- Кнопки -->
          <div class="flex gap-4">
            <button @click="handleStay"
              class="flex-1 py-4 bg-[#0077B6] text-white text-xl font-bold rounded-full hover:bg-[#005a8b] transition-colors">
              {{ translations[store.language].stay }}
            </button>
            <button @click="handleExit"
              class="flex-1 py-4 bg-gray-300 text-gray-700 text-xl font-bold rounded-full hover:bg-gray-400 transition-colors">
              {{ translations[store.language].exit }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
import { ref, watch, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/app'
import { useMainActions } from "../stores/mainActions";

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const router = useRouter()
const store = useAppStore()

const timeRemaining = ref(5)
let countdownInterval = null

// Тексты на двух языках
const translations = {
  kz: {
    title: 'Сіз әлі осындасыз ба?',
    message: 'Жұмысты жалғастыру үшін "ҚАЛУ" батырмасын басыңыз',
    stay: 'ҚАЛУ',
    exit: 'ШЫҒУ'
  },
  ru: {
    title: 'Вы еще здесь?',
    message: 'Нажмите "ОСТАТЬСЯ" для продолжения работы',
    stay: 'ОСТАТЬСЯ',
    exit: 'ВЫЙТИ'
  },
  en: {
    title: 'Are you still here?',
    message: 'Press "STAY" to continue interaction',
    stay: 'STAY',
    exit: 'EXIT'
  }
}

// Запускаем обратный отсчет
const startCountdown = () => {
  timeRemaining.value = 5

  countdownInterval = setInterval(() => {
    timeRemaining.value--

    if (timeRemaining.value <= 0) {
      clearInterval(countdownInterval)
      handleExit()
    }
  }, 1000)
}

// Останавливаем таймер
const stopCountdown = () => {
  if (countdownInterval) {
    clearInterval(countdownInterval)
    countdownInterval = null
  }
}

// Остаемся в системе
const handleStay = () => {
  stopCountdown()
  emit('close')
}

// Выходим на главную
const handleExit = () => {
  stopCountdown()
  emit('close')
  // Сбрасываем состояние
  store.setSelectedCategory(null)
  store.setLanguage(null)
  useMainActions().changeLang(null);
  useMainActions().setUserType(null)
  router.push('/')
}

// Следим за показом окна
watch(() => props.isVisible, (newValue) => {
  if (newValue) {
    startCountdown()
  } else {
    stopCountdown()
  }
})

// Чистим таймер при удалении компонента
onUnmounted(() => {
  stopCountdown()
})
</script>

<style scoped>
/* Анимация появления */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .relative,
.modal-leave-active .relative {
  transition: transform 0.3s ease;
}

.modal-enter-from .relative {
  transform: scale(0.9);
}

.modal-leave-to .relative {
  transform: scale(0.9);
}
</style>