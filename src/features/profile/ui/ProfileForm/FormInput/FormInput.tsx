import { InputHTMLAttributes } from 'react';

type FormInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

const FormInput = ({ label, id, className = '', ...rest }: FormInputProps) => {
  return (
    <div className="flex flex-1 min-w-0 max-w-[391px] flex-col font-poppins gap-[20px]">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        className={`w-full h-[48px] placeholder:text-gray-dark border border-[#222] rounded-lg py-[12px] px-[10px] ${className}`}
        {...rest}
      />
    </div>
  );
};

export default FormInput;
