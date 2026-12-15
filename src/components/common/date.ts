const persianDateFormatter = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
});

export function formatPersianDate(isoDate: string): string {
  return persianDateFormatter.format(new Date(isoDate));
}
