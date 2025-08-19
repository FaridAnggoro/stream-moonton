export default function Checkbox({ className = '', name, value, checked = false, handleChange, ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            name={name}
            value={value}
            handleChange={(e) => handleChange(e)}
            className={
                'rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500 ' +
                className
            }
            defaultChecked={checked}
        />
    );
}
