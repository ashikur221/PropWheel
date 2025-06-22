import PropTypes from 'prop-types';

const TextInput = ({
    label,
    name,
    register,
    required = true,
    placeholder,
    type = "text",
    className = "",
}) => (
    <div className={`w-full ${className}`}>
        <label htmlFor={name} className="block font-medium mb-3">
            {label}
        </label>
        <input
            id={name}
            {...register(name, { required })}
            className="block w-full bg-white px-4 py-3 border border-[#F0F0F0] text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            type={type}
            placeholder={placeholder}
            required={required}
        />
    </div>
);

TextInput.propTypes = {
    label: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    register: PropTypes.func.isRequired,
    required: PropTypes.bool,
    placeholder: PropTypes.string,
    type: PropTypes.string,
    className: PropTypes.string,
};

export default TextInput;