// Custom Icons for better resemblance to iOS 17
const SignalIcon = () => (
    <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
        <rect x="1" y="8" width="3" height="4" rx="1" />
        <rect x="6" y="5" width="3" height="7" rx="1" />
        <rect x="11" y="2" width="3" height="10" rx="1" />
        <rect x="16" y="0" width="3" height="12" rx="1" />
    </svg>
);

const WifiIcon = () => (
    <svg width="22" height="16" viewBox="0 0 22 16" fill="currentColor">
        <path d="M11 13.5C11.8284 13.5 12.5 14.1716 12.5 15C12.5 15.8284 11.8284 16.5 11 16.5C10.1716 16.5 9.5 15.8284 9.5 15C9.5 14.1716 10.1716 13.5 11 13.5Z" />
        <path d="M5.63604 10.5C8.36988 7.76616 13.6301 7.76616 16.364 10.5C16.7545 10.8905 17.3877 10.8905 17.7782 10.5C18.1687 10.1095 18.1687 9.47631 17.7782 9.08579C14.0345 5.34211 7.96547 5.34211 4.22183 9.08579C3.8313 9.47631 3.8313 10.1095 4.22183 10.5C4.61235 10.8905 5.24554 10.8905 5.63604 10.5Z" />
        <path d="M1.3934 6.25736C6.46732 1.18344 15.5327 1.18344 20.6066 6.25736C20.9971 6.64788 21.6303 6.64788 22.0208 6.25736C22.4113 5.86684 22.4113 5.23364 22.0208 4.84312C15.9333 -1.24436 6.06673 -1.24436 -0.020813 4.84312C-0.411337 5.23364 -0.411337 5.86684 -0.020813 6.25736C0.369711 6.64788 1.0029 6.64788 1.3934 6.25736Z" />
    </svg>
);

const BatteryIcon = () => (
    <svg width="28" height="13" viewBox="0 0 28 13" fill="none">
        <rect x="0.5" y="0.5" width="24" height="12" rx="3.5" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
        <rect x="2" y="2" width="21" height="9" rx="1.5" fill="currentColor" />
        <path d="M26 4C26.5523 4 27 4.44772 27 5V8C27 8.55228 26.5523 9 26 9V4Z" fill="currentColor" fillOpacity="0.4" />
    </svg>
);

export const StatusBar = ({ time = "9:41" }) => (
    <div className="w-full h-14 flex justify-between items-end px-7 pb-2 text-white/90 absolute top-0 z-50 font-semibold tracking-wide antialiased shadow-sm select-none pointer-events-none">
        <span className="text-[17px] leading-none ml-2">{time}</span>
        <div className="flex items-center gap-2 mr-2">
            <SignalIcon />
            <WifiIcon />
            <BatteryIcon />
        </div>
    </div>
);

export const HomeIndicator = () => (
    <div className="absolute bottom-1 left-0 right-0 flex justify-center z-50 pointer-events-none">
        <div className="w-[140px] h-[5px] bg-white rounded-full opacity-60"></div>
    </div>
);

export const ScreenHeader = ({
    title,
    subtitle
}: {
    title: string;
    subtitle?: string;
}) => (
    <div className="pt-14 pb-4 px-6 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-md sticky top-0 z-40">
        <h1 className="text-2xl font-bold text-white leading-none">{title}</h1>
        {subtitle && <p className="text-white/60 text-sm font-medium mt-1">{subtitle}</p>}
    </div>
);
