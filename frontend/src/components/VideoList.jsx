export function VideoList({ videos }) {
  if (!videos?.length) {
    return (
      <section className="section-block">
        <h2>Location videos</h2>
        <p className="muted">Add a YouTube API key to show related location videos.</p>
      </section>
    );
  }

  return (
    <section className="section-block">
      <h2>Location videos</h2>
      <div className="video-grid">
        {videos.map((video) => (
          <a href={video.url} target="_blank" rel="noreferrer" className="video-card" key={video.id}>
            {video.thumbnail ? <img src={video.thumbnail} alt="" /> : null}
            <strong>{video.title}</strong>
            <span>{video.channelTitle}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
