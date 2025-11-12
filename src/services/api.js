import competitionsData from '../data/competitions.json'; // Данные о соревнованиях

// Функция для получения всех соревнований
export const getCompetitions = async () => {
  return competitionsData;
};
