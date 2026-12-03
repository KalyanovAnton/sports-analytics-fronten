const API_BASE_URL = 'http://localhost:5000';



export interface WorkoutInput {
  date: string;
  durationSeconds: number;
  avgHeartRate: number;
  maxHeartRate: number;
}

export interface RegisterDto {
  email: string;
  password: string;
  age?: number;
  weightKg?: number;
}

export interface LoginDto {
  email: string;
  password: string;
}

function isTokenExpired(token: string | null): boolean {
  if (!token) return true;

  try {
    const payloadBase64 = token.split('.')[1];
    if (!payloadBase64) return true;

    const normalized = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(atob(normalized));

    if (!decoded.exp) return false;
    return decoded.exp <= Math.floor(Date.now() / 1000);
  } catch {
    return true;
  }
}
// 1. Отримати аналітику та історію тренувань поточного юзера з БД
export async function fetchUserAnalytics() {
  const token = localStorage.getItem('token');
  if (isTokenExpired(token)) {
    localStorage.removeItem('token');
    throw new Error('Термін дії токена закінчився. Увійдіть знову.');
  }
  
  const res = await fetch(`${API_BASE_URL}/analytics`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });

  if (res.status === 401) {
    localStorage.removeItem('token');
    throw new Error('Сесія завершилася. Увійдіть знову.');
  }

  if (!res.ok) {
    throw new Error('Помилка при завантаженні аналітики');
  }

  return res.json();
}

// 2. Додати нове тренування в базу для поточного юзера
export async function addWorkout(data: WorkoutInput) {
  const token = localStorage.getItem('token');

  if (isTokenExpired(token)) {
    localStorage.removeItem('token');
    throw new Error('Термін дії токена закінчився. Увійдіть знову.');
  }

  const res = await fetch(`${API_BASE_URL}/analytics/workouts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (res.status === 401) {
    localStorage.removeItem('token');
    throw new Error('Сесія завершилася. Увійдіть знову.');
  }

  if (!res.ok) {
    throw new Error('Помилка при збереженні тренування');
  }

  return res.json();
}

// 3. Видалити тренування за його ID
export async function deleteWorkout(workoutId: string) {
  const token = localStorage.getItem('token');

  if (isTokenExpired(token)) {
    localStorage.removeItem('token');
    throw new Error('Термін дії токена закінчився. Увійдіть знову.');
  }

  const res = await fetch(`${API_BASE_URL}/analytics/workouts/${workoutId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    
  });

  if (res.status === 401) {
    localStorage.removeItem('token');
    throw new Error('Сесія завершилася. Увійдіть знову.');
  }

  if (!res.ok) {
    throw new Error('Помилка при видаленні тренування');
  }

  return res.json();
}

// Реєстрація та Логін
export async function registerUser(data: RegisterDto) {
  const res = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const jsonResponse = await res.json();
  if (!res.ok) throw new Error(jsonResponse.message || 'Помилка при реєстрації');
  return jsonResponse;
}

export async function loginUser(data: LoginDto) {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const jsonResponse = await res.json();
  if (!res.ok) throw new Error(jsonResponse.message || 'Невірний email або пароль');
  return jsonResponse;
}