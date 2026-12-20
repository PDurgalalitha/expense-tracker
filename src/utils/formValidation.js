export const validateField = (field, value) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const nameRegex = /^[A-Za-z\s'-]{2,}$/;

  switch (field) {
    case 'firstName':
      if (!value?.trim()) return 'First name is required.';
      if (!nameRegex.test(value.trim())) return 'Enter a valid first name (at least 2 letters).';
      return;

    case 'lastName':
      if (!value?.trim()) return 'Last name is required.';
      if (!nameRegex.test(value.trim())) return 'Enter a valid last name (at least 2 letters).';
      return;

    case 'email':
      if (!value?.trim()) return 'Email is required.';
      if (!emailRegex.test(value.trim())) return 'Please enter a valid email address.';
      return;

    case 'password':
      if (!value) return 'Password is required.';
      if (value.length < 6) return 'Password must be at least 6 characters.';
      return;

    default:
      return;
  }
};