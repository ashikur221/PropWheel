import PropTypes from 'prop-types';

const FormSection = ({ title, children, className = "" }) => (
    <>
        <h2 className="text-xl font-medium mb-4 mt-8">{title}</h2>
        <div className={`flex flex-col md:flex-row gap-5 mb-4 ${className}`}>
            {children}
        </div>
    </>
);

FormSection.propTypes = {
    title: PropTypes.string.isRequired,
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};

export default FormSection;