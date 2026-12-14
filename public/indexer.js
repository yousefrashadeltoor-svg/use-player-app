self.onmessage = function(event) {
  const { files } = event.data;
  const result = [];
  for (let index = 0; index < files.length; index++) {
    const file = files[index];
    const ext = file.name.split('.').pop().toLowerCase();
    let kind = 'document';
    if (/^(mp3|wav|flac|m4a|aac|ogg|opus|aiff)$/.test(ext)) kind = 'audio';
    else if (/^(mp4|webm|mkv|mov|avi|m4v)$/.test(ext)) kind = 'video';
    else if (/^(jpg|jpeg|png|webp|gif|avif|bmp|svg)$/.test(ext)) kind = 'image';
    result.push({ index, kind, format: ext.toUpperCase(), name: file.name, size: file.size });
    self.postMessage({ current: index + 1, total: files.length, name: file.name, active: true });
  }
  self.postMessage({ result, active: false, current: files.length, total: files.length, name: 'Complete' });
};
