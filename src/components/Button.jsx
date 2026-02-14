export default function Button({ children, variant = 'primary', ...props }) {
  const baseClasses = 'px-6 py-2.5 rounded-lg font-semibold transition duration-300 text-sm inline-block text-center';
  const variants = {
    primary: 'bg-primary text-white hover:bg-opacity-85 active:bg-opacity-100',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]}`}
      {...props}
    >
      {children}
    </button>
  );
}
