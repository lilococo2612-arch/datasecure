import { forwardRef, type ImgHTMLAttributes } from 'react'
import './image.css'

interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
}

const Image = forwardRef<HTMLImageElement, ImageProps>(
  ({ src, alt = '', width, height, className, ...props }, ref) => {
    return (
      <img
        ref={ref}
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading="lazy"
        {...props}
      />
    );
  }
);

Image.displayName = 'Image';

export { Image };
export type { ImageProps };
