import { defineStore, storeToRefs } from "pinia";
// import { useAxiosGET } from "../../composables/useAxiosGET";
import { useMainData } from "./mainData";
import { useRouter } from "vue-router";

export const useMainActions = defineStore("mainActions ", () => {
  const mainData = storeToRefs(useMainData());
  const router = useRouter();

  // смена языка
  const changeLang = (lang) => {
    mainData.language.value = lang;
    getAppeals();
    setSelectedAppeal();
  };
  const setSelectedAppeal = (appeal) => {
    mainData.selectedAppeal.value = appeal;
  };

  // определяем статус клиента
  const setUserType = (type) => {
    mainData.userType.value = type;
    if (type !== "legal_entity") {
      router.push({ name: "appeals" }).catch((err) => {
        console.error("Navigation error:", err);
      });
    }
  };
  const getAppeals = () => {
    const lang = mainData.language.value || "ru";
    const entity = mainData.userType.value;
    const allData = mainData.data.value;

    mainData.selectedUserTypeData.value = allData[lang][entity] || [];

    if (!allData || !allData[lang] || !allData[lang][entity]) {
      mainData.selectedUserTypeData.value = [];
      return;
    }
  };

  const getAppealDocs = (id) => {
    mainData.appealDocuments.value =
      mainData.data.value[mainData.language.value][
        mainData.userType.value
      ].find((appeal) => appeal.id === Number(id))?.documents || [];
  };
  const resetLang = () => {
    mainData.language = "";
  };

  return {
    setSelectedAppeal,
    resetLang,
    getAppealDocs,
    setUserType,
    changeLang,
    getAppeals,
  };
});
