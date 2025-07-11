import { defineStore } from "pinia";
import { ref } from "vue";
import dataJson from "../../public/data.json";

export const useMainData = defineStore("mainData", () => {
  const path = ref("api/v1/merchandise");

  // Язык приложения
  const language = ref("");

  // Выбранный тип пользователя
  const userType = ref("");

  // Список обращений
  const selectedUserTypeData = ref([]);

  // Данные о образениях и перечней документов к ним
  const data = ref(dataJson);

  // Выбранное обращение
  const selectedAppeal = ref("");

  // Перечень документов к выбранному обращению
  const appealDocuments = ref([]);

  return {
    appealDocuments,
    selectedAppeal,
    selectedUserTypeData,
    data,
    path,
    userType,
    language,
  };
});
