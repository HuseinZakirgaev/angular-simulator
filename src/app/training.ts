// ==================== ИНТЕРФЕЙСЫ ====================

// Задание 6
interface IUser {
  id: number;
  name: string;
  age: number;
  isActive: boolean;
  email?: string;
}

// Задание 7
interface IDeveloper extends IUser {
  stack: string[];
  grade: 'junior' | 'middle' | 'senior';
}

// ==================== ПЕРЕМЕННЫЕ ====================

// Задание 4
let uploadStatus: 'loading' | 'success' | 'error' = 'loading';

// Задание 5
let textFormat: 'uppercase' | 'lowercase' | 'capitalize' = 'capitalize';

// Задание 10 (массив объектов на основе IUser)
const users: IUser[] = [
  { id: 1, name: 'Алексей', age: 24, isActive: true, email: 'alex@mail.com' },
  { id: 2, name: 'Мария', age: 19, isActive: false },
  { id: 3, name: 'Дмитрий', age: 31, isActive: true, email: 'dima@mail.com' },
  { id: 4, name: 'Елена', age: 27, isActive: false },
];

// ==================== ФУНКЦИИ ====================

// Задание 3
function sum(a: number, b: number): number {
  return a + b;
}

// Задание 8
function formatText(
  text: string,
  format: 'uppercase' | 'lowercase' | 'capitalize'
): string {
  switch (format) {
    case 'uppercase':
      return text.toUpperCase();
    case 'lowercase':
      return text.toLowerCase();
    case 'capitalize':
      return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }
}

// Задание 9
function removeChar(text: string, char: string): string {
  return text.replaceAll(char, '');
}

// ==================== ФИЛЬТРАЦИЯ И ПРОВЕРКА ====================

// Задание 10 (фильтрация по параметру isActive)
const activeUsers: IUser[] = users.filter((user: IUser): boolean => user.isActive);

console.log('Задание 3 (сумма):', sum(12, 8));
console.log('Задание 4 (статус):', uploadStatus);
console.log('Задание 5 и 8 (форматирование):', formatText('hELLo WoRLd', textFormat));
console.log('Задание 9 (удаление символа):', removeChar('javascript', 'a'));
console.log('Задание 10 (активные пользователи):', activeUsers);