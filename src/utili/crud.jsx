// Read
export const readContent = () => {
  const data = localStorage.getItem('tasks');
  return data ? JSON.parse(data) : [];
};

// Create
export const writeContent = (data) => {
  localStorage.setItem('tasks', JSON.stringify(data, null, 2));
};

// Update
export const updateContent = (id, updatedFields) => {
  const tasks = readContent();
  const updated = tasks.map(p =>
    p.id === id ? { ...p, ...updatedFields } : p
  );
  writeContent(updated);
  return updated;
};

// Delete
export const deleteContent = (id) => {
  const tasks = readContent();
  const filtered = tasks.filter(p => p.id !== id);
  writeContent(filtered);
  return filtered;
};