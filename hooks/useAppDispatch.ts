import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/lib/store';

/**
 * Pre-typed useDispatch hook for Redux dispatch
 * Use throughout app instead of plain useDispatch()
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();

/**
 * Pre-typed useSelector hook for Redux state access
 * Use throughout app instead of plain useSelector()
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
