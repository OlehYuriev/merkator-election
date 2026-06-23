import { notify } from "./notify";
type ApiError = {
  response?: {
    status?: number;
    data?: {
      message?: string;
    };
  };
};
export const handleError = (error: unknown) => {
  const err = error as ApiError;

  const response = err.response;
  if (response) {
    switch (true) {
      case response.status === 401: // Unauthorized
        notify.error("Необхідна авторизація. Будь ласка, увійдіть у систему.");
        break;
      case response.status === 403: // Access Denied
        notify.error("Доступ заборонено. Ви не маєте прав для цього дії.");
        break;
      case response.status === 404: // Not Found
        notify.error("Запитувана сторінка не знайдена.");
        break;
      case response.status === 500: // Server Error
        notify.error("Виникла помилка на сервері. Спробуйте пізніше.");
        break;
      default:
        notify.error(`Невідома помилка: ${response.status}`);
        break;
    }
  } else {
    notify.error("Немає з'єднання з сервером або мережеві проблеми.");
  }
};
