const Button = ({ onClick, children, className = "btn-primary", style = {}, type = "button" }) => {
  return (
    <button type={type} className={className} onClick={onClick} style={style}>
      {children}
    </button>
  );
};

export default Button;
