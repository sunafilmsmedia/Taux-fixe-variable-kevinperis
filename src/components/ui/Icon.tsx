const paths = {
  phone: "M7.5 3H4.8A1.8 1.8 0 0 0 3 5c.7 8.8 7.2 15.3 16 16a1.8 1.8 0 0 0 2-1.8v-2.7a1.7 1.7 0 0 0-1.3-1.7l-3.2-.8a1.7 1.7 0 0 0-1.7.5L13 16a15 15 0 0 1-5-5l1.5-1.8A1.7 1.7 0 0 0 10 7.5l-.8-3.2A1.7 1.7 0 0 0 7.5 3Z",
  message: "M21 11.5a8.7 8.7 0 0 1-9 8.5 10 10 0 0 1-4.2-.95L3 21l1.45-4.85A8.1 8.1 0 0 1 3 11.5 8.7 8.7 0 0 1 12 3a8.7 8.7 0 0 1 9 8.5ZM8 10h8m-8 3.5h5",
  mail: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 6l9 7 9-7",
  arrow: "M3 12h17m-7-7 7 7-7 7",
  tick: "m5 12 4 4L19 6",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2",
};

export default function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
