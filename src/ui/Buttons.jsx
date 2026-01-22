import { IoIosCheckmarkCircle,IoIosRadioButtonOff,IoIosAdd } from "react-icons/io"

const baseStyle = "text-blue-500 cursor-pointer"

export const Buttons = ({children, onClick, type = "button", className = ""}) => (
    <button
        onClick={onClick}
        type={type}
        className={`bg-white hover:bg-blue-400 hover:text-white font-semibold py-1 px-2 rounded-lg transition-all ${className}`}>
        {children}
    </button>
)

export const Check = ({onClick , size , className = ""}) => ( 
    <IoIosCheckmarkCircle
        onClick={onClick} 
        size={size}
        className={`${baseStyle} ${className}`}
    />
)

export const UnCheck = ({onClick , size , className = ""}) => (
    <IoIosRadioButtonOff
        onClick={onClick}
        size={size}
        className={`${baseStyle} ${className}`}
    />
)

export const AddIcon = ({onClick, size, className = ""}) =>(
    <IoIosAdd
        onClick={onClick}
        size={size}
        className={`${baseStyle} ${className}`}
    />
)