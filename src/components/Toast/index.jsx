import Toast from 'react-native-toast-message';
/**
 * Show a success toast
 * @param {string} text1 - Title
 * @param {string} text2 - Message
 */
export const showSuccess = (text1, text2) => {
  Toast.show({
    type: 'success',
    text1,
    text2,
  });
};

/**
 * Show an error toast
 * @param {string} text1 - Title
 * @param {string} text2 - Message
 */
export const showError = (text1, text2) => {
  Toast.show({
    type: 'error',
    text1,
    text2,
  });
};

/**
 * Show an info toast
 * @param {string} text1 - Title
 * @param {string} text2 - Message
 */
export const showInfo = (text1, text2) => {
  Toast.show({
    type: 'info',
    text1,
    text2,
  });
};
