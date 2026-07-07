function Button({
  text,
  icon,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
}) {
  const variants = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white",

    success:
      "bg-green-600 hover:bg-green-700 text-white",

    warning:
      "bg-amber-500 hover:bg-amber-600 text-white",

    danger:
      "bg-red-600 hover:bg-red-700 text-white",

    secondary:
      "bg-slate-500 hover:bg-slate-600 text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex
        items-center
        gap-2
        px-5
        py-2.5
        rounded-lg
        font-medium
        transition-all
        duration-300
        shadow-md
        hover:shadow-lg
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${variants[variant]}
      `}
    >
      {icon}

      <span>{text}</span>
    </button>
  );
}

export default Button;