// Общие правила валидации для react-hook-form (форма скидки и форма заказа)
export const contactRules = {
  name: {
    required: 'Enter your name',
    minLength: { value: 2, message: 'Name is too short' },
  },
  phone: {
    required: 'Enter your phone number',
    pattern: {
      value: /^\+?[\d\s()-]{10,18}$/,
      message: 'Invalid phone number',
    },
  },
  email: {
    required: 'Enter your email',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Invalid email',
    },
  },
};
