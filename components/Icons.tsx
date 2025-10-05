import React from 'react';

export const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

export const MinusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
  </svg>
);

export const XIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export const DivideIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5zM4.5 12h15" />
    </svg>
  );

export const PuzzleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.595.484-1.087 1.088-1.087h.001c.603 0 1.087.492 1.087 1.087v.001c0 .595-.484 1.087-1.088 1.087h-.001a1.086 1.086 0 01-1.087-1.087v.001zM16.425 9.75a.75.75 0 00-1.06-1.06l-3 3-.75-.75a.75.75 0 00-1.06 1.06l1.25 1.25a.75.75 0 001.06 0l3.5-3.5zM12 12.75a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5H12a.75.75 0 01-.75-.75z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 8.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6A2.25 2.25 0 0115.75 3.75h2.25A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25h2.25a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
);


export const CheckCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const XCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const StarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
  </svg>
);

export const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.572L16.5 21.75l-.398-1.178a3.375 3.375 0 00-2.455-2.456L12.5 17.25l1.178-.398a3.375 3.375 0 002.455-2.456L16.5 13.5l.398 1.178a3.375 3.375 0 002.456 2.456l1.178.398-1.178.398a3.375 3.375 0 00-2.456 2.456z" />
    </svg>
);

export const BrainIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.438.995s.145.755.438.995l1.003.827c.43.354.52.97.26 1.431l-1.296 2.247a1.125 1.125 0 01-1.37.49l-1.217-.456c-.355-.133-.75-.072-1.075.124a6.57 6.57 0 01-.22.127c-.332.183-.582.495-.645.87l-.213 1.281c-.09.543-.56.94-1.11.94h-2.593c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.063-.374-.313-.686-.645-.87a6.52 6.52 0 01-.22-.127c-.324-.196-.72-.257-1.075-.124l-1.217.456a1.125 1.125 0 01-1.37-.49l-1.296-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.437-.995s-.145-.755-.437-.995l-1.004-.827a1.125 1.125 0 01-.26-1.431l1.296-2.247a1.125 1.125 0 011.37-.49l1.217.456c.355.133.75.072 1.075-.124.072-.044.146-.087.22-.127.332-.183.582-.495.645-.87l.213-1.281z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const LightbulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-11.625 6.01 6.01 0 00-1.5-1.125 6.01 6.01 0 00-1.5 1.125A6.01 6.01 0 0012 12.75zm0 0a6.01 6.01 0 01-1.5 1.125m1.5-1.125a6.01 6.01 0 001.5 1.125" />
    </svg>
);

export const BookOpenIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18c-2.305 0-4.408.867-6 2.292m0-14.25v14.25" />
    </svg>
);

export const StopwatchIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const AcademicCapIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path d="M12 14l9-5-9-5-9 5 9 5z" />
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20M1 12v6a1 1 0 001 1h10a1 1 0 001-1v-6" />
    </svg>
);

export const TableIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 6.375h17.25M3.375 12h17.25m-17.25 5.625h17.25M7.875 3.375v17.25m8.25-17.25v17.25" />
    </svg>
);

export const FractionIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 12h10" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 7.5v-2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 15.5c0 .69.56 1.25 1.25 1.25.69 0 1.25-.56 1.25-1.25s-.56-1.25-1.25-1.25H11.25v2.5h2.5" />
    </svg>
);

export const DecimalIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5v.01" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 10v4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h.01" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 14h-2c-1.1 0-2-.9-2-2s.9-2 2-2h2v4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11h-2" />
    </svg>
);

// Animal Icons for Multiplication Table
export const DuckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="20" cy="20" r="20" fill="#FFD15C"/>
        <path d="M29.5 22C29.5 25.0376 25.1756 27.5 20 27.5C14.8244 27.5 10.5 25.0376 10.5 22" fill="#F48C2B" stroke="#A65415" strokeWidth="2"/>
        <circle cx="14" cy="17" r="3" fill="black"/>
        <circle cx="26" cy="17" r="3" fill="black"/>
        <path d="M20 9C18.8954 9 18 9.89543 18 11V13C18 14.1046 18.8954 15 20 15C21.1046 15 22 14.1046 22 13V11C22 9.89543 21.1046 9 20 9Z" fill="#FFD15C"/>
    </svg>
);

export const MonkeyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="20" cy="23" r="17" fill="#A67B5B"/>
        <path d="M20 16C25.5228 16 30 19.8056 30 24.1667C30 28.5278 25.5228 32.3333 20 32.3333C14.4772 32.3333 10 28.5278 10 24.1667C10 19.8056 14.4772 16 20 16Z" fill="#F0D5B9"/>
        <circle cx="15" cy="22" r="2" fill="black"/>
        <circle cx="25" cy="22" r="2" fill="black"/>
        <path d="M18 28C18 26.8954 18.8954 26 20 26C21.1046 26 22 26.8954 22 28" stroke="black" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="9" cy="14" r="7" fill="#A67B5B"/>
        <circle cx="31" cy="14" r="7" fill="#A67B5B"/>
    </svg>
);

export const PandaIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="20" cy="20" r="20" fill="white"/>
        <circle cx="13" cy="15" r="6" fill="#4A4A4A"/>
        <circle cx="27" cy="15" r="6" fill="#4A4A4A"/>
        <circle cx="14" cy="16" r="2" fill="white"/>
        <circle cx="26" cy="16" r="2" fill="white"/>
        <circle cx="20" cy="23" r="3" fill="#4A4A4A"/>
        <path d="M18 28C18 27.4477 18.4477 27 19 27H21C21.5523 27 22 27.4477 22 28" fill="#4A4A4A"/>
        <circle cx="8" cy="8" r="6" fill="#4A4A4A"/>
        <circle cx="32" cy="8" r="6" fill="#4A4A4A"/>
    </svg>
);

export const FrogIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M2,20 A18,18 0 0,1 38,20" fill="#84CC16"/>
        <circle cx="12" cy="16" r="7" fill="#84CC16"/>
        <circle cx="28" cy="16" r="7" fill="#84CC16"/>
        <circle cx="12" cy="16" r="3" fill="white"/>
        <circle cx="28" cy="16" r="3" fill="white"/>
        <circle cx="12" cy="16" r="1.5" fill="black"/>
        <circle cx="28" cy="16" r="1.5" fill="black"/>
        <path d="M14 26C14 24 16 23 20 23C24 23 26 24 26 26" stroke="black" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

export const HippoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect y="10" width="40" height="30" rx="20" fill="#A5B4FC"/>
        <circle cx="11" cy="13" r="3" fill="black"/>
        <circle cx="29" cy="13" r="3" fill="black"/>
        <ellipse cx="15" cy="25" rx="5" ry="3" fill="#818CF8"/>
        <ellipse cx="25" cy="25" rx="5" ry="3" fill="#818CF8"/>
    </svg>
);

export const FoxIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M20 0L38 20V40H2V20L20 0Z" fill="#F97316"/>
        <path d="M20 18C26 18 31 22 31 28V33H9V28C9 22 14 18 20 18Z" fill="white"/>
        <circle cx="14" cy="20" r="2" fill="black"/>
        <circle cx="26" cy="20" r="2" fill="black"/>
        <polygon points="19,25 21,25 20,27" fill="black"/>
    </svg>
);

export const CowIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="20" cy="23" r="17" fill="white"/>
        <path d="M12 3C8 6 9 12 14 12C19 12 18 7 15 4" fill="#4A4A4A"/>
        <path d="M28 3C32 6 31 12 26 12C21 12 22 7 25 4" fill="#4A4A4A"/>
        <ellipse cx="20" cy="28" rx="10" ry="7" fill="#F0D5B9"/>
        <circle cx="17" cy="28" r="2" fill="#4A4A4A"/>
        <circle cx="23" cy="28" r="2" fill="#4A4A4A"/>
        <circle cx="15" cy="20" r="2" fill="black"/>
        <circle cx="25" cy="20" r="2" fill="black"/>
    </svg>
);

export const GiraffeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect y="10" width="40" height="30" rx="10" fill="#FBBF24"/>
        <circle cx="13" cy="20" r="2" fill="black"/>
        <circle cx="27" cy="20" r="2" fill="black"/>
        <path d="M18 28C18 26.8954 18.8954 26 20 26C21.1046 26 22 26.8954 22 28" stroke="#A16207" strokeWidth="2" strokeLinecap="round"/>
        <rect x="14" y="2" width="4" height="8" rx="2" fill="#A16207"/>
        <rect x="22" y="2" width="4" height="8" rx="2" fill="#A16207"/>
    </svg>
);

export const BearIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="20" cy="20" r="20" fill="#854D0E"/>
        <circle cx="10" cy="10" r="8" fill="#A16207"/>
        <circle cx="30" cy="10" r="8" fill="#A16207"/>
        <circle cx="20" cy="23" r="8" fill="#FDE68A"/>
        <circle cx="15" cy="20" r="2" fill="black"/>
        <circle cx="25" cy="20" r="2" fill="black"/>
        <circle cx="20" cy="22" r="2" fill="black"/>
        <path d="M18 26H22" stroke="black" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

export const ElephantIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="20" cy="20" r="20" fill="#7DD3FC"/>
        <path d="M4 10C-2 25 10 35 15 25" fill="#A5B4FC" stroke="#0369A1" strokeWidth="2"/>
        <path d="M36 10C42 25 30 35 25 25" fill="#A5B4FC" stroke="#0369A1" strokeWidth="2"/>
        <path d="M20 22C16 22 15 25 15 28C15 32 20 35 20 35C20 35 25 32 25 28C25 25 24 22 20 22Z" fill="#A5B4FC"/>
        <circle cx="15" cy="20" r="2" fill="black"/>
        <circle cx="25" cy="20" r="2" fill="black"/>
    </svg>
);

export const LoginIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
    </svg>
);

export const UserCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const GearIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.438.995s.145.755.438.995l1.003.827c.43.354.52.97.26 1.431l-1.296 2.247a1.125 1.125 0 01-1.37.49l-1.217-.456c-.355-.133-.75-.072-1.075.124a6.57 6.57 0 01-.22.127c-.332.183-.582.495-.645.87l-.213 1.281c-.09.543-.56.94-1.11.94h-2.593c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.063-.374-.313-.686-.645-.87a6.52 6.52 0 01-.22-.127c-.324-.196-.72-.257-1.075-.124l-1.217.456a1.125 1.125 0 01-1.37-.49l-1.296-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.437-.995s-.145-.755-.437-.995l-1.004-.827a1.125 1.125 0 01-.26-1.431l1.296-2.247a1.125 1.125 0 011.37-.49l1.217.456c.355.133.75.072 1.075-.124.072-.044.146-.087.22-.127.332-.183.582-.495.645-.87l.213-1.281z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const HistoryIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const BackspaceIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75L14.25 12m0 0l2.25 2.25M14.25 12L12 14.25m-2.58 4.92l-6.375-6.375a1.125 1.125 0 010-1.59L9.42 4.83c.211-.211.498-.33.796-.33H19.5a2.25 2.25 0 012.25 2.25v10.5a2.25 2.25 0 01-2.25 2.25h-9.284c-.298 0-.585-.119-.796-.33z" />
    </svg>
);