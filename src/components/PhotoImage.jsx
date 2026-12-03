import useObjectUrl from '../hooks/useObjectUrl.js';

// Shows one photo (a Blob). It is a component of its own because a Hook cannot be
// called inside a loop, but a list can render one PhotoImage for each photo.
function PhotoImage({ blob, alt, className }) {
  const url = useObjectUrl(blob);
  return url && <img src={url} alt={alt} className={className} />;
}

export default PhotoImage;
