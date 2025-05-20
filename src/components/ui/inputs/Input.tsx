import { InputText } from 'primereact/inputtext';
import React from 'react';

type InputProps = React.ComponentProps<typeof InputText> & {
  label?: string;
  error?: string;
  icon?: string;
};

const Input: React.FC<InputProps> = ({ label, error, ...props }) => (
  <div className='mb-4'>
    {label && <label className='block mb-1 font-medium'>{label}</label>}
    <InputText
      {...props}
      className={`w-full px-4 py-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500 ${error ? 'border-red-500' : 'border-gray-300'}`}
    />
    {error && <div className='text-red-500 text-xs mt-1'>{error}</div>}
  </div>
);

export default Input;
