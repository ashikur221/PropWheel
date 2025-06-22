import PropTypes from 'prop-types';

const SelectInput = ({
  label,
  name,
  register,
  options,
  required = true,
  placeholder,
  className = "",
  error,
  defaultValue = "",
  caseInsensitive = true
}) => {
  const normalizedDefault = caseInsensitive 
    ? defaultValue?.toString().toLowerCase() 
    : defaultValue;

  return (
    <div className={`w-full ${className}`}>
      <label htmlFor={name} className="block font-medium mb-3">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      <select
        id={name}
        {...register(name, { required })}
        defaultValue={normalizedDefault}
        className={`w-full px-4 py-3 rounded-lg border ${
          error ? 'border-red-500' : 'border-gray-300'
        } focus:outline-none focus:ring-2 focus:ring-primary`}
      >
        <option value="">{placeholder}</option>
        {options?.map((option) => (
          <option 
            key={option.value} 
            value={option.value}
            selected={
              caseInsensitive
                ? normalizedDefault === option.value?.toString().toLowerCase()
                : normalizedDefault === option.value
            }
          >
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-sm text-red-600">{error.message || `${label} is required`}</p>
      )}
    </div>
  );
};

SelectInput.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  register: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.any.isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
  required: PropTypes.bool,
  placeholder: PropTypes.string,
  className: PropTypes.string,
  error: PropTypes.object,
  defaultValue: PropTypes.any,
  caseInsensitive: PropTypes.bool,
};

export default SelectInput;