const PhoneShot = ({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
}) => (
  <figure className={`phone-frame ${className}`}>
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
    />
  </figure>
);

export default PhoneShot;
