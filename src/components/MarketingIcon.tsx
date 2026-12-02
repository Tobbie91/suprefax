const iconPaths: Record<string, string> = {
  bank: "M2 8l10-5 10 5H2Zm0 13h20M5 12v5m5-5v5m4-5v5m5-5v5",
  receipt: "M4 3l3 1.5L9.5 3 12 4.5 14.5 3 17 4.5 20 3v18l-3-1.5-2.5 1.5-2.5-1.5L9.5 21 7 19.5 4 21V3Zm4 6h8m-8 4h8m-8 4h5",
  document: "M11 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9l6 6v4m-6-10v6h6m-6 9 3 3 5-5",
  building: "M2 21h20M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M2 21V10h4m12 0h4v11M10 8h4m-4 4h4m-4 9v-5h4v5",
  people: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-5-8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8",
  handshake: "M2 5l-1 10 7 7a2 2 0 0 0 3-3l2 2a2 2 0 0 0 3-3l1 1a2 2 0 0 0 3-3l1 1 2-2-1-10-3 1-4-2a4 4 0 0 0-4 1l-4 4a2 2 0 0 0 3 3l2-2h2l6 6M2 6h6",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 7v5h4",
  mail: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 2 10 7 10-7",
  shield: "M12 2a21 21 0 0 0 8 4v6c0 4-3 8-8 10-5-2-8-6-8-10V6a21 21 0 0 0 8-4Zm-3 10 2 2 4-4",
  folder: "M3 6a2 2 0 0 1 2-2h4l3 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Zm5 7 3 3 5-5",
};

export default function Icon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={iconPaths[name]} /></svg>;
}
