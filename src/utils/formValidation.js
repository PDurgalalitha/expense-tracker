import { today } from "../components/transactionForm";

export const validateField = (field, value, type='') => {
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
    case 'title':
      if (!value.trim()) return "Title is required";
      return;
    case 'amount':
      if (
      !value ||
      !Number.isFinite(Number(value)) ||
      Number(value) <= 0
    ) return "Enter a valid amount"
    case 'date':
      if (!value) {
      return "Date is required";
    } else if (value > today()) {
      return "Future dates are not allowed";
    } 
    return;
    case 'category':
      if(type=='expense' &&!value) return "Please select a category"
      return;
    
    default:
      return;
  }
};