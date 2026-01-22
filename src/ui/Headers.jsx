// hedingTags

const baseStyle = "font-medium"

export const H1 = ({children, className = ""}) =>(
    <h1 className={`${baseStyle} text-2xl ${className}`}>{children}</h1>
)

export const H2 = ({children, className = ""}) =>(
    <h2 className={`${baseStyle} ${className}`}>{children}</h2>
)
