document.querySelectorAll('[data-copy-target]').forEach((button) => {
  button.addEventListener('click', async () => {
    const source = document.getElementById(button.dataset.copyTarget || '');
    const toast = document.querySelector('.toast');
    if (!source || !toast) return;

    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      toast.textContent = 'Citation copied';
    } catch {
      toast.textContent = 'Unable to access the clipboard';
    }

    toast.classList.add('visible');
    window.setTimeout(() => toast.classList.remove('visible'), 1800);
  });
});

const realTaskVideoSelect = document.getElementById('real-task-video-select');
const realTaskVideoPlayer = document.getElementById('real-task-video-player');
const realTaskVideoStatus = document.getElementById('real-task-video-status');

if (realTaskVideoSelect && realTaskVideoPlayer) {
  realTaskVideoSelect.addEventListener('change', () => {
    const selectedTask = realTaskVideoSelect.selectedOptions[0];
    if (!selectedTask) return;

    // Do not autoplay after a task change; preserve the visitor's playback choice.
    realTaskVideoPlayer.pause();
    realTaskVideoPlayer.src = selectedTask.value;
    realTaskVideoPlayer.load();
    if (realTaskVideoStatus) {
      realTaskVideoStatus.textContent = `${selectedTask.textContent.trim()} selected.`;
    }
  });
}
