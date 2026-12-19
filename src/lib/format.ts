const number = new Intl.NumberFormat("en-US");

export const formatSqft = (value: number) => `${number.format(value)} sq ft`;

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );

export const projectLocation = (p: { area: string; city: string }) => `${p.area}, ${p.city}`;
