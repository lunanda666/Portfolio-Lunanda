const paths = {
  arrow: <path d="M4 12h16m-7-7 7 7-7 7" />,
  external: <path d="M5 19 19 5M7 5h12v12" />,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>,
  moon: <path d="M20.7 14.3A9.1 9.1 0 0 1 9.7 3.2a9.1 9.1 0 1 0 11 11.1Z"/>,
  star: <path d="M12 0Q13 11 24 12 13 13 12 24 11 13 0 12 11 11 12 0" stroke="none" fill="currentColor"/>,
  logo: <><ellipse cx="12" cy="12" rx="12" ry="5.5" transform="rotate(-44 12 12)" strokeWidth="0.85" /><path d="M12 0Q13 11 23 12 13 13 12 24 11 13 1 12 11 11 12 0" stroke="none" fill="currentColor"/></>,
  dice: <path d="M12 1 22 7v10l-10 6-10-6V7ZM2 7l10-2 10 2-4 10-6 6-6-6ZM6 17 12 5l6 12ZM12 1v4M2 17h4m12 0h4"/>,
  github: <path stroke="none" fill="currentColor" d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.8-.25.8-.56v-2.16c-3.24.71-3.92-1.37-3.92-1.37-.53-1.33-1.3-1.68-1.3-1.68-1.06-.72.07-.71.07-.71 1.17.08 1.79 1.19 1.79 1.19 1.04 1.78 2.73 1.26 3.4.96.1-.75.4-1.26.74-1.55-2.59-.3-5.31-1.3-5.31-5.78 0-1.28.45-2.33 1.2-3.15-.12-.29-.52-1.48.12-3.1 0 0 .98-.32 3.2 1.2a11 11 0 0 1 5.83 0c2.23-1.52 3.2-1.2 3.2-1.2.64 1.62.24 2.8.12 3.1a4.47 4.47 0 0 1 1.2 3.15c0 4.49-2.73 5.47-5.32 5.76.42.36.78 1.07.78 2.16v3.18c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>,
};

export default function Icon({ name, size = 18 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
