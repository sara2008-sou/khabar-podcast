async function loadEpisode() {
  try {
    const res = await fetch(`episode.json?t=${Date.now()}`);
    if (!res.ok) throw new Error("Failed to load episode.json");
    const data = await res.json();

    document.getElementById("episode-title").textContent = data.title || "Latest Episode";
    document.getElementById("episode-date").textContent = data.date || "";
    document.getElementById("episode-id").textContent = data.episodeId || "EPISODE";
    document.getElementById("episode-badge").textContent = `LIVE • ${data.episodeId || "NEW"}`;

    if (data.audioUrl) {
      const audio = document.getElementById("audio-player");
      document.getElementById("audio-source").src = data.audioUrl;
      audio.load();
    }

    document.getElementById("transcript-text").textContent = data.transcript || "No transcript available.";
    document.getElementById("stat-total").textContent = data.stats?.total ?? 0;
    document.getElementById("stat-merged").textContent = data.stats?.merged ?? 0;
    document.getElementById("stat-picked").textContent = data.stats?.picked ?? 5;

    const grid = document.getElementById("stories-grid");
    grid.innerHTML = "";
    (data.stories || []).forEach((story, index) => {
      const card = document.createElement("div");
      card.className = "story-card";
      card.innerHTML = `
        <div class="story-rank">#${index + 1}</div>
        <div class="story-title">${story.title}</div>
        <div class="story-sources">${story.sourcesCount || 1} sources • ${story.sourceName || ""}</div>
      `;
      grid.appendChild(card);
    });
  } catch (err) {
    console.error(err);
    document.getElementById("transcript-text").textContent = "Could not load episode data.";
  }
}

loadEpisode();
