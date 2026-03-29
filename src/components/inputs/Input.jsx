function Input({label, type, className = ""}) {
    return (
        <div className="">
            <label htmlFor="">{type}</label>
            <input type={type} className={`${className}`} />
        </div>
    )
}
export default Input;
