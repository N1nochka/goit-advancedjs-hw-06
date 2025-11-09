/*
  Вам потрібно реалізувати інтерфейс KeyValuePair, який описує пару ключ-значення. 
  Використовуйте generics, щоб цей інтерфейс міг працювати з будь-якими типами ключів та значень.
*/

interface KeyValuePair<K, V> {
  key: K;
  value: V;
}

const pair1: KeyValuePair<string, number> = { key: 'age', value: 25 };
const pair2: KeyValuePair<number, boolean> = { key: 1, value: true };
const pair3: KeyValuePair<string, string[]> = { key: 'tags', value: ['ts', 'generics'] };
const pair4: KeyValuePair<symbol, Date> = { key: Symbol('id'), value: new Date() };

console.log(pair1, pair2, pair3, pair4);

export {};
