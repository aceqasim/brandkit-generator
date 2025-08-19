import React from 'react'

const Textarea = ({ className = "", ...props }: TextareaProps   ) => {
    return (
        <textarea className="   p-2 rounded-lg border border-gray-300 bg-white px-4 py-3 text-base placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className} "></textarea>
    )
}

export default Textarea