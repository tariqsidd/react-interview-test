// Fake backend: ek hi call me poore 500 users. Isko change karne ki zaroorat nahi.
const ROLES = ['Admin', 'Manager', 'Developer', 'Designer', 'QA', 'Support'];
const NAMES = ['Ali', 'Sara', 'Ahmed', 'Fatima', 'Usman', 'Ayesha', 'Bilal', 'Zainab', 'Hamza', 'Hira'];

export function fetchUsers() {
  const users = Array.from({ length: 500 }, (_, i) => {
    const id = i + 1;
    return {
      id,
      name: `${NAMES[id % NAMES.length]} ${id}`,
      contact: `+92 3${String(id).padStart(9, '0').slice(0, 2)} ${String(id * 7919).padStart(7, '0').slice(-7)}`,
      role: ROLES[id % ROLES.length],
      salary: 50000 + ((id * 3571) % 250000),
      checked: false,
    };
  });
  return new Promise((resolve) => setTimeout(() => resolve(users), 400));
}
