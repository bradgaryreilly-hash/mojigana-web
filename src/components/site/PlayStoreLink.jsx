import { PLAY_STORE_URL } from '../../data/androidApp';

const PlayStoreLink = ({ className = '', imgClassName = 'h-14 w-auto' }) => (
  <a
    href={PLAY_STORE_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center rounded-xl active:scale-95 transition-transform ${className}`}
  >
    <img
      src="/google-play-badge.png"
      alt="Get it on Google Play"
      width="646"
      height="250"
      className={imgClassName}
    />
  </a>
);

export default PlayStoreLink;
