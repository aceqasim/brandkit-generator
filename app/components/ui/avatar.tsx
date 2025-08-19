import Image from 'next/image';
import { HTMLAttributes } from 'react';

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
    src?: string;
    alt?: string;
    size?: 'sm' | 'md' | 'lg';
    initials?: string;
}

export function Avatar({
    src,
    alt = '',
    size = 'md',
    initials,
    className = '',
    ...props
}: AvatarProps) {
    const sizeClasses = {
        sm: 'w-8 h-8 text-xs',
        md: 'w-10 h-10 text-sm',
        lg: 'w-12 h-12 text-base',
    };

    if (src) {
        return (
            <Image
                src={src}
                alt={alt}
                className={`${sizeClasses[size]} rounded-full object-cover ${className}`}
                {...props}
            />
        );
    }

    return (
        <div
            className={`${sizeClasses[size]} rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-medium ${className}`}
            {...props}
        >
            {initials?.substring(0, 2).toUpperCase()}
        </div>
    );
}