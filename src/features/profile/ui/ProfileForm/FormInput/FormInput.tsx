import { InputHTMLAttributes } from 'react';

type FormInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  labelClassName?: string;
};

const FormInput = ({ label, labelClassName, id, className = '', ...rest }: FormInputProps) => {
  return (
    <div className="flex flex-1 min-w-0 flex-col font-poppins gap-[20px]">
      <label htmlFor={id} className={labelClassName}>
        {label}
      </label>
      <input
        id={id}
        className={`w-full h-[48px] placeholder:text-gray-dark border border-[#222] rounded-lg py-[12px] px-[10px] ${className}`}
        {...rest}
      />
    </div>
  );
};

export default FormInput;
