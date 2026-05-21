import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@/features/auth/auth-slice';
import { authApi } from '@/features/auth/auth-api';
import { dashboardApi } from '@/features/dashboard/dashboard-api';
import { investorsApi } from '@/features/investors/investors-api';
import { projectsApi } from '@/features/projects/projects-api';
import { companiesApi } from '@/features/companies/companies-api';
import { transactionsApi } from '@/features/transactions/transactions-api';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [dashboardApi.reducerPath]: dashboardApi.reducer,
    [investorsApi.reducerPath]: investorsApi.reducer,
    [projectsApi.reducerPath]: projectsApi.reducer,
    [companiesApi.reducerPath]: companiesApi.reducer,
    [transactionsApi.reducerPath]: transactionsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      dashboardApi.middleware,
      investorsApi.middleware,
      projectsApi.middleware,
      companiesApi.middleware,
      transactionsApi.middleware,
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
