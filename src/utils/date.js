function showFormattedDate(date) {
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return new Date(date).toLocaleDateString('id-ID', options);
}

function postedAt(date) {
  const now = new Date();
  const posted = new Date(date);
  const diff = now - posted;

  const diffInSeconds = Math.floor(diff / 1000);
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);
  const diffInWeeks = Math.floor(diffInDays / 7);
  const diffInMonths = Math.floor(diffInDays / 30);
  const diffInYears = Math.floor(diffInDays / 365);

  if (diffInSeconds < 60) {
    return 'Baru saja';
  }
  if (diffInMinutes < 60) {
    return `${diffInMinutes} menit yang lalu`;
  }
  if (diffInHours < 24) {
    return `${diffInHours} jam yang lalu`;
  }
  if (diffInDays < 7) {
    return `${diffInDays} hari yang lalu`;
  }
  if (diffInWeeks < 4) {
    return `${diffInWeeks} minggu yang lalu`;
  }
  if (diffInMonths < 12) {
    return `${diffInMonths} bulan yang lalu`;
  }
  return `${diffInYears} tahun yang lalu`;
}

export { showFormattedDate, postedAt };
