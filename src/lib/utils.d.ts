import { type ClassValue } from "clsx";
export declare function cn(...inputs: ClassValue[]): string;
export declare function formatCurrency(amount: number, currency?: string, options?: Intl.NumberFormatOptions): string;
export declare function generateUniqueId(prefix?: string): string;
export declare function truncateText(text: string, maxLength: number): string;
export declare function formatDate(date: Date, options?: Intl.DateTimeFormatOptions): string;
export declare function debounce<Args extends unknown[]>(func: (...args: Args) => unknown, wait: number): (...args: Args) => void;
export declare function throttle<Args extends unknown[]>(func: (...args: Args) => unknown, limit: number): (...args: Args) => void;
