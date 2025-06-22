import PropTypes from 'prop-types';

const TextAreaInput = ({
    label,
    name,
    register,
    required = true,
    placeholder,
    rows = 4,
    className = "",
}) => (
    <div className={`w-full ${className}`}>
        <label htmlFor={name} className="block font-medium mb-3">
            {label}
        </label>
        <textarea
            id={name}
            {...register(name, { required })}
            className="block w-full min-h-[100px] border border-[#F0F0F0] bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            rows={rows}
            placeholder={placeholder}
            required={required}
        />
    </div>
);

TextAreaInput.propTypes = {
    label: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    register: PropTypes.func.isRequired,
    required: PropTypes.bool,
    placeholder: PropTypes.string,
    rows: PropTypes.number,
    className: PropTypes.string,
};

export default TextAreaInput;