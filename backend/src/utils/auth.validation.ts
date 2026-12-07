import * as yup from 'yup';

export const registerSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, 'Ім’я має містити щонайменше 2 символи')
    .max(80, 'Ім’я не може перевищувати 80 символів')
    .required('Ім’я обов’язкове'),
  email: yup
    .string()
    .trim()
    .lowercase()
    .email('Некоректний формат email')
    .required('Email обов’язковий'),
  password: yup
    .string()
    .min(6, 'Пароль має містити щонайменше 6 символів')
    .max(100, 'Пароль не може перевищувати 100 символів')
    .required('Пароль обов’язковий'),
});

export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .lowercase()
    .email('Некоректний формат email')
    .required('Email обов’язковий'),
  password: yup.string().required('Пароль обов’язковий'),
});

export type RegisterInput = yup.InferType<typeof registerSchema>;
export type LoginInput = yup.InferType<typeof loginSchema>;
