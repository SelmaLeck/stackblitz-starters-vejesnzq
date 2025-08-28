let player;

// YouTube IFrame API lädt automatisch diese Funktion
function onYouTubeIframeAPIReady() {
  player = new YT.Player('ytplayer');
}

// Play Button
document.getElementById('play').addEventListener('click', () => {
  if (player) player.playVideo();
});

// Pause Button
document.getElementById('pause').addEventListener('click', () => {
  if (player) player.pauseVideo();
});
