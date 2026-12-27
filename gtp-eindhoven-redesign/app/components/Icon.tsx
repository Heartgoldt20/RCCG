const paths = {
  live: "M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.500zM10 8.800v6.400l5.500-3.200z",
  heart: "M12 20s-8-4.900-8-10.700A4.600 4.600 0 0 1 12 6.300a4.600 4.600 0 0 1 8 3C20 15.100 12 20 12 20z",
  home: "M4 11.500 12 4l8 7.500V20h-5.500v-5.500h-5V20H4z",
  pin: "M12 21s7-6.300 7-11.500a7 7 0 0 0-14 0C5 14.700 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
  calendar: "M4 6.500h16V20H4zM4 10.500h16M8 4v4M16 4v4",
  phone: "M6 4h3.500l1.500 4.500-2 1.500a11 11 0 0 0 5 5l1.500-2 4.500 1.500V18a2 2 0 0 1-2 2A14 14 0 0 1 4 6a2 2 0 0 1 2-2z",
  mail: "M3.500 6h17v12.500h-17zM4 6.500l8 6.500 8-6.500",
  arrow: "M4 12h15M13 6l6 6-6 6",
};

export type IconName = keyof typeof paths;

export default function Icon({ name }: { name: IconName }) {
  return <svg className="icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
