/*
  Ви маєте форму реєстрації користувачів. 
  Іноді потрібно попередньо заповнити форму даними користувача для оновлення його профілю. 
  Однак вам не завжди потрібно заповнити всі поля. Наприклад, користувач може хотіти оновити лише свій email та пароль, 
  залишивши ім'я та прізвище без змін.

  Виправте тип у аргументі функції так, щоб не було помилок типу.
*/

type User = {
  name: string;
  surname: string;
  email: string;
  password: string;
}

function createOrUpdateUser(initialValues: Partial<User>) {
  console.log(initialValues);
}

// Варіанти використання:
createOrUpdateUser({ email: 'user@mail.com', password: 'password123' });
createOrUpdateUser({ name: 'Max', email: 'max@mail.com' }); 
createOrUpdateUser({ surname: 'Smith', password: '1234' });
createOrUpdateUser({ name: 'Max', surname: 'Smith', email: 'max@mail.com', password: '1234' }); 

export {};