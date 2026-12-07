'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import {
  loginRequest,
  logoutRequest,
  registerRequest,
  type LoginPayload,
  type RegisterPayload,
} from '@/lib/api/auth';
import { getApiErrorMessage } from '@/lib/api/client';
import { useAuthStore } from '@/lib/store/authStore';

export const useLoginMutation = (redirectTo = '/') => {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: (payload: LoginPayload) => loginRequest(payload),
    onSuccess: (user) => {
      setUser(user);
      toast.success(`Вітаємо, ${user.name}`);
      router.push(redirectTo);
      router.refresh();
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, 'Не вдалося увійти'));
    },
  });
};

export const useRegisterMutation = () => {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: (payload: RegisterPayload) => registerRequest(payload),
    onSuccess: (user) => {
      setUser(user);
      toast.success('Акаунт успішно створено');
      router.push('/');
      router.refresh();
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, 'Помилка реєстрації'));
    },
  });
};

export const useLogoutMutation = () => {
  const router = useRouter();
  const clearUser = useAuthStore((state) => state.clearUser);

  return useMutation({
    mutationFn: logoutRequest,
    onSuccess: () => {
      clearUser();
      toast.success('Ви вийшли з акаунту');
      router.push('/');
      router.refresh();
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, 'Не вдалося вийти'));
    },
  });
};
