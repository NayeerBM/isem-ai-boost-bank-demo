// Sidebar Dashboard (vuesax/outline/home-2)
// Not used yet: sidebar item shown like Figma, page not built.
export function HomeIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M14.8263 18.958H5.1763C2.893 18.958 1.043 17.099 1.043 14.816V8.641C1.043 7.5077 1.743 6.0827 2.643 5.3827L7.1346 1.8827C8.4846 0.8327 10.643 0.7827 12.043 1.766L17.193 5.3743C18.1846 6.066 18.9596 7.5493 18.9596 8.7577V14.824C18.9596 17.099 17.1096 18.958 14.8263 18.958ZM7.9013 2.866L3.4096 6.366C2.818 6.8327 2.293 7.891 2.293 8.641V14.816C2.293 16.408 3.5846 17.708 5.1763 17.708H14.8263C16.418 17.708 17.7096 16.416 17.7096 14.824V8.7577C17.7096 7.9577 17.1346 6.8493 16.4763 6.3993L11.3263 2.791C10.3763 2.1243 8.8096 2.1577 7.9013 2.866Z" fill={color} />
            <path d="M10 15.625C9.6583 15.625 9.375 15.342 9.375 15V12.5C9.375 12.158 9.6583 11.875 10 11.875C10.3417 11.875 10.625 12.158 10.625 12.5V15C10.625 15.342 10.3417 15.625 10 15.625Z" fill={color} />
        </svg>
    );
}

// Sidebar Portfolio (briefcase)
// Not used yet: sidebar item shown like Figma, page not built.
export function BriefcaseIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M17.5 11.045C15.1171 12.009 12.5704 12.502 10 12.499C7.3475 12.499 4.8167 11.983 2.5 11.045M10 9.999H10.0083M13.3333 4.999V3.333C13.3333 2.891 13.1577 2.467 12.8452 2.154C12.5326 1.842 12.1087 1.666 11.6667 1.666H8.3333C7.8913 1.666 7.4674 1.842 7.1548 2.154C6.8423 2.467 6.6667 2.891 6.6667 3.333V4.999H13.3333ZM4.1667 16.666H15.8333C16.2754 16.666 16.6993 16.49 17.0118 16.178C17.3244 15.865 17.5 15.441 17.5 14.999V6.666C17.5 6.224 17.3244 5.8 17.0118 5.488C16.6993 5.175 16.2754 4.999 15.8333 4.999H4.1667C3.7246 4.999 3.3007 5.175 2.9882 5.488C2.6756 5.8 2.5 6.224 2.5 6.666V14.999C2.5 15.441 2.6756 15.865 2.9882 16.178C3.3007 16.49 3.7246 16.666 4.1667 16.666Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Sidebar Onboard (archive)
// Not used yet: sidebar item shown like Figma, page not built.
export function ArchiveIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M4.1667 3.334H15.8333C16.7538 3.334 17.5 4.08 17.5 5.001C17.5 5.921 16.7538 6.667 15.8333 6.667H4.1667C3.2462 6.667 2.5 5.921 2.5 5.001C2.5 4.08 3.2462 3.334 4.1667 3.334Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M4.168 6.668V15.001C4.168 15.443 4.3436 15.867 4.6561 16.18C4.9687 16.492 5.3926 16.668 5.8346 16.668H14.168C14.61 16.668 15.0339 16.492 15.3465 16.18C15.659 15.867 15.8346 15.443 15.8346 15.001V6.668" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M8.332 10H11.6654" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Sidebar Client Profile (proicons:folder)
// Not used yet: sidebar item shown like Figma, page not built.
export function FolderIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M2.293 7.186V13.335C2.293 14.219 2.6442 15.067 3.2693 15.692C3.8944 16.318 4.7422 16.669 5.6263 16.669H14.3763C15.2604 16.669 16.1082 16.318 16.7333 15.692C17.3584 15.067 17.7096 14.219 17.7096 13.335V8.594C17.7096 7.71 17.3584 6.862 16.7333 6.237C16.1082 5.612 15.2604 5.26 14.3763 5.26H10.0013M2.293 7.186V5.832C2.293 5.169 2.5564 4.533 3.0252 4.064C3.494 3.595 4.1299 3.332 4.793 3.332H7.2096C7.4832 3.332 7.7542 3.386 8.007 3.49C8.2598 3.595 8.4895 3.749 8.683 3.942L10.0013 5.261L8.6863 6.576C8.4928 6.77 8.2631 6.923 8.0103 7.028C7.7575 7.132 7.4866 7.186 7.213 7.186H2.293Z" strokeWidth="1.2" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Sidebar Watchlist (alert-circle)
export function AlertCircleIcon({ width = 20, height = 20, color = "#AA263C", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M17.5 10C17.5 14.142 14.1421 17.5 10 17.5C5.8579 17.5 2.5 14.142 2.5 10C2.5 5.858 5.8579 2.5 10 2.5C14.1421 2.5 17.5 5.858 17.5 10Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M10 6.666V9.999" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M10 13.334H10.0083Z" fill={color} />
            <path d="M10 13.334H10.0083" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Sidebar Tx Monitoring (group)
// Not used yet: sidebar item shown like Figma, page not built.
export function TxMonitoringIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M10 4.633H18.3333" strokeWidth="1.3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M11.85 1.666H16.4833C17.9667 1.666 18.3333 2.033 18.3333 3.499V6.924C18.3333 8.391 17.9667 8.758 16.4833 8.758H11.85C10.3667 8.758 10 8.391 10 6.924V3.499C10 2.033 10.3667 1.666 11.85 1.666Z" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M1.668 14.217H10.0013" strokeWidth="1.3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M3.518 11.25H8.1513C9.6346 11.25 10.0013 11.617 10.0013 13.083V16.508C10.0013 17.975 9.6346 18.342 8.1513 18.342H3.518C2.0346 18.342 1.668 17.975 1.668 16.508V13.083C1.668 11.617 2.0346 11.25 3.518 11.25Z" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M18.3333 12.5C18.3333 15.725 15.725 18.333 12.5 18.333L13.375 16.875" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M1.668 7.499C1.668 4.274 4.2763 1.666 7.5013 1.666L6.6263 3.124" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Sidebar Tx Screening (card)
// Not used yet: sidebar item shown like Figma, page not built.
export function CardIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1.668 7.088H18.3346" strokeWidth="1.3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M5 13.754H6.6667" strokeWidth="1.3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M8.75 13.754H12.0833" strokeWidth="1.3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M5.368 2.92H14.6263C17.593 2.92 18.3346 3.653 18.3346 6.578V13.42C18.3346 16.345 17.593 17.078 14.6346 17.078H5.368C2.4096 17.087 1.668 16.353 1.668 13.428V6.578C1.668 3.653 2.4096 2.92 5.368 2.92Z" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Sidebar Fraud (eye)
// Not used yet: sidebar item shown like Figma, page not built.
export function EyeIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M11.6693 9.999C11.6693 10.919 10.9231 11.665 10.0026 11.665C9.0821 11.665 8.3359 10.919 8.3359 9.999C8.3359 9.078 9.0821 8.332 10.0026 8.332C10.9231 8.332 11.6693 9.078 11.6693 9.999Z" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M18.3346 9.999C16.1121 13.889 13.3346 15.833 10.0013 15.833C6.668 15.833 3.8905 13.889 1.668 9.999C3.8905 6.11 6.668 4.166 10.0013 4.166C13.3346 4.166 16.1121 6.11 18.3346 9.999Z" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Sidebar Reports (clipboard-list)
// Not used yet: sidebar item shown like Figma, page not built.
export function ClipboardListIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M7.5013 4.167H5.8346C5.3926 4.167 4.9687 4.342 4.6561 4.655C4.3436 4.967 4.168 5.391 4.168 5.833V15.833C4.168 16.275 4.3436 16.699 4.6561 17.012C4.9687 17.324 5.3926 17.5 5.8346 17.5H14.168C14.61 17.5 15.0339 17.324 15.3465 17.012C15.659 16.699 15.8346 16.275 15.8346 15.833V5.833C15.8346 5.391 15.659 4.967 15.3465 4.655C15.0339 4.342 14.61 4.167 14.168 4.167H12.5013M7.5013 4.167C7.5013 4.609 7.6769 5.033 7.9895 5.345C8.302 5.658 8.7259 5.833 9.168 5.833H10.8346C11.2767 5.833 11.7006 5.658 12.0131 5.345C12.3257 5.033 12.5013 4.609 12.5013 4.167M7.5013 4.167C7.5013 3.725 7.6769 3.301 7.9895 2.988C8.302 2.676 8.7259 2.5 9.168 2.5H10.8346C11.2767 2.5 11.7006 2.676 12.0131 2.988C12.3257 3.301 12.5013 3.725 12.5013 4.167M10.0013 10H12.5013M10.0013 13.333H12.5013M7.5013 10H7.5096M7.5013 13.333H7.5096" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Sidebar item chevron-down (14px)
// Not used yet: expand arrow only works for Watchlist; other items have no sub-menu yet.
export function ChevronDownIcon({ width = 14, height = 14, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M3.5 5.25L7 8.75L10.5 5.25" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Header notifications (bell)
// Not used yet: header button has no Figma target, no action.
export function BellIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M8.33 4.1667C8.33 3.7246 8.51 3.3007 8.82 2.9882C9.13 2.6756 9.56 2.5 10 2.5C10.44 2.5 10.86 2.6756 11.18 2.9882C11.49 3.3007 11.67 3.7246 11.67 4.1667C12.62 4.6192 13.44 5.3236 14.03 6.2044C14.61 7.0852 14.95 8.1092 15 9.1667V11.6667C15.06 12.1848 15.24 12.6809 15.53 13.1151C15.82 13.5493 16.21 13.9095 16.67 14.1667H3.33C3.79 13.9095 4.17 13.5493 4.46 13.1151C4.75 12.6809 4.94 12.1848 5 11.6667V9.1667C5.05 8.1092 5.38 7.0852 5.97 6.2044C6.56 5.3236 7.38 4.6192 8.33 4.1667" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M7.5 14.166V14.9993C7.5 15.6624 7.76 16.2983 8.23 16.7671C8.7 17.236 9.34 17.4993 10 17.4993C10.66 17.4993 11.3 17.236 11.77 16.7671C12.24 16.2983 12.5 15.6624 12.5 14.9993V14.166" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Header AI chat (message)
// Not used yet: header button has no Figma target, no action.
export function MessageIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M3.33 17.4993V6.666C3.33 6.003 3.6 5.3671 4.06 4.8982C4.53 4.4294 5.17 4.166 5.83 4.166H14.17C14.83 4.166 15.46 4.4294 15.93 4.8982C16.4 5.3671 16.67 6.003 16.67 6.666V11.666C16.67 12.3291 16.4 12.9649 15.93 13.4338C15.46 13.9026 14.83 14.166 14.17 14.166H6.67L3.33 17.4993Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M6.66 7.5H13.33" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M6.66 10.832H11.66" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Header more apps (grid)
// Not used yet: header button has no Figma target, no action.
export function AppsIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M17.5 16.25C17.5 15.9185 17.37 15.6005 17.13 15.3661C16.9 15.1317 16.58 15 16.25 15C15.92 15 15.6 15.1317 15.37 15.3661C15.13 15.6005 15 15.9185 15 16.25C15 16.5815 15.13 16.8995 15.37 17.1339C15.6 17.3683 15.92 17.5 16.25 17.5C16.58 17.5 16.9 17.3683 17.13 17.1339C17.37 16.8995 17.5 16.5815 17.5 16.25ZM11.25 16.25C11.25 15.9185 11.12 15.6005 10.88 15.3661C10.65 15.1317 10.33 15 10 15C9.67 15 9.35 15.1317 9.12 15.3661C8.88 15.6005 8.75 15.9185 8.75 16.25C8.75 16.5815 8.88 16.8995 9.12 17.1339C9.35 17.3683 9.67 17.5 10 17.5C10.33 17.5 10.65 17.3683 10.88 17.1339C11.12 16.8995 11.25 16.5815 11.25 16.25ZM5 16.25C5 15.9185 4.87 15.6005 4.63 15.3661C4.4 15.1317 4.08 15 3.75 15C3.42 15 3.1 15.1317 2.87 15.3661C2.63 15.6005 2.5 15.9185 2.5 16.25C2.5 16.5815 2.63 16.8995 2.87 17.1339C3.1 17.3683 3.42 17.5 3.75 17.5C4.08 17.5 4.4 17.3683 4.63 17.1339C4.87 16.8995 5 16.5815 5 16.25ZM17.5 10C17.5 9.6685 17.37 9.3505 17.13 9.1161C16.9 8.8817 16.58 8.75 16.25 8.75C15.92 8.75 15.6 8.8817 15.37 9.1161C15.13 9.3505 15 9.6685 15 10C15 10.3315 15.13 10.6495 15.37 10.8839C15.6 11.1183 15.92 11.25 16.25 11.25C16.58 11.25 16.9 11.1183 17.13 10.8839C17.37 10.6495 17.5 10.3315 17.5 10ZM17.5 3.75C17.5 3.4185 17.37 3.1005 17.13 2.8661C16.9 2.6317 16.58 2.5 16.25 2.5C15.92 2.5 15.6 2.6317 15.37 2.8661C15.13 3.1005 15 3.4185 15 3.75C15 4.0815 15.13 4.3995 15.37 4.6339C15.6 4.8683 15.92 5 16.25 5C16.58 5 16.9 4.8683 17.13 4.6339C17.37 4.3995 17.5 4.0815 17.5 3.75ZM11.25 10C11.25 9.6685 11.12 9.3505 10.88 9.1161C10.65 8.8817 10.33 8.75 10 8.75C9.67 8.75 9.35 8.8817 9.12 9.1161C8.88 9.3505 8.75 9.6685 8.75 10C8.75 10.3315 8.88 10.6495 9.12 10.8839C9.35 11.1183 9.67 11.25 10 11.25C10.33 11.25 10.65 11.1183 10.88 10.8839C11.12 10.6495 11.25 10.3315 11.25 10ZM11.25 3.75C11.25 3.4185 11.12 3.1005 10.88 2.8661C10.65 2.6317 10.33 2.5 10 2.5C9.67 2.5 9.35 2.6317 9.12 2.8661C8.88 3.1005 8.75 3.4185 8.75 3.75C8.75 4.0815 8.88 4.3995 9.12 4.6339C9.35 4.8683 9.67 5 10 5C10.33 5 10.65 4.8683 10.88 4.6339C11.12 4.3995 11.25 4.0815 11.25 3.75ZM5 10C5 9.6685 4.87 9.3505 4.63 9.1161C4.4 8.8817 4.08 8.75 3.75 8.75C3.42 8.75 3.1 8.8817 2.87 9.1161C2.63 9.3505 2.5 9.6685 2.5 10C2.5 10.3315 2.63 10.6495 2.87 10.8839C3.1 11.1183 3.42 11.25 3.75 11.25C4.08 11.25 4.4 11.1183 4.63 10.8839C4.87 10.6495 5 10.3315 5 10ZM5 3.75C5 3.4185 4.87 3.1005 4.63 2.8661C4.4 2.6317 4.08 2.5 3.75 2.5C3.42 2.5 3.1 2.6317 2.87 2.8661C2.63 3.1005 2.5 3.4185 2.5 3.75C2.5 4.0815 2.63 4.3995 2.87 4.6339C3.1 4.8683 3.42 5 3.75 5C4.08 5 4.4 4.8683 4.63 4.6339C4.87 4.3995 5 4.0815 5 3.75Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Header user pill chevron-down (12px)
// Not used yet: header button has no Figma target, no action.
export function UserMenuChevronIcon({ width = 12, height = 12, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M3 4.5L6 7.5L9 4.5" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Name Screening settings (icon-park-outline:setting-config)
export function SettingConfigIcon({ width = 20, height = 20, color = "#161419", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M17.29 4.167H14.79M11.46 2.5V5.833M11.46 4.167H2.29M5.63 10H2.29M8.96 8.333V11.667M18.13 10H8.96M17.29 15.833H14.79M11.46 14.167V17.5M11.46 15.833H2.29" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Collapsed section toggle (ic:round-plus)
export function PlusIcon({ width = 14, height = 14, color = "#161419", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M10.501 7.583H7.585V10.499C7.585 10.654 7.523 10.802 7.414 10.912C7.304 11.021 7.156 11.083 7.001 11.083C6.847 11.083 6.698 11.021 6.589 10.912C6.479 10.802 6.418 10.654 6.418 10.499V7.583H3.501C3.347 7.583 3.198 7.521 3.089 7.412C2.979 7.302 2.918 7.154 2.918 6.999C2.918 6.845 2.979 6.696 3.089 6.587C3.198 6.477 3.347 6.416 3.501 6.416H6.418V3.499C6.418 3.345 6.479 3.196 6.589 3.087C6.698 2.977 6.847 2.916 7.001 2.916C7.156 2.916 7.304 2.977 7.414 3.087C7.523 3.196 7.585 3.345 7.585 3.499V6.416H10.501C10.656 6.416 10.804 6.477 10.914 6.587C11.023 6.696 11.085 6.845 11.085 6.999C11.085 7.154 11.023 7.302 10.914 7.412C10.804 7.521 10.656 7.583 10.501 7.583Z" fill={color} />
        </svg>
    );
}

// Table header sort (mynaui:chevron-up-down-solid)
export function SortIcon({ width = 18, height = 18, color = "#BFBFBF", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M9.397 2.602C9.292 2.497 9.149 2.438 9 2.438C8.85 2.438 8.707 2.497 8.602 2.602L5.602 5.602C5.497 5.707 5.438 5.85 5.438 6C5.438 6.149 5.497 6.292 5.602 6.397H12.397C12.502 6.292 12.562 6.149 12.562 6C12.562 5.85 12.502 5.707 12.397 5.602L9.397 2.602ZM12.397 12.397C12.502 12.292 12.562 12.149 12.562 12C12.562 11.85 12.502 11.707 12.397 11.602H5.602C5.497 11.707 5.438 11.85 5.438 12C5.438 12.149 5.497 12.292 5.602 12.397L8.602 15.397C8.707 15.502 8.85 15.562 9 15.562C9.149 15.562 9.292 15.502 9.397 15.397L12.397 12.397Z" fill={color} />
        </svg>
    );
}

// Table action (eye, 18px)
// Not used yet: History row view has no Figma target, no action.
export function ViewIcon({ width = 18, height = 18, color = "#161419", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M10.5 9C10.5 9.828 9.83 10.5 9 10.5C8.17 10.5 7.5 9.828 7.5 9C7.5 8.172 8.17 7.5 9 7.5C9.83 7.5 10.5 8.172 10.5 9Z" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M16.5 9C14.5 12.5 12 14.25 9 14.25C6 14.25 3.5 12.5 1.5 9C3.5 5.5 6 3.75 9 3.75C12 3.75 14.5 5.5 16.5 9Z" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Table filter button (mynaui:filter)
// Not used yet: History filter has no Figma target, no action.
export function FilterIcon({ width = 20, height = 20, color = "#161419", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M3.75 5.834H16.25M5.83 10.001H14.17M8.33 14.167H11.67" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Table search box (search)
export function SearchIcon({ width = 20, height = 20, color = "#161419", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <circle cx="9.81" cy="9.805" r="7.49047" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M15.02 15.404L17.95 18.333" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Pagination previous (ic_Chevron Left)
export function ChevronLeftIcon({ width = 24, height = 24, color = "#D9D9D9", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M10.41 12L14.71 16.29C15.1 16.68 15.1 17.32 14.71 17.71C14.32 18.1 13.68 18.1 13.29 17.71L8.29 12.71C7.9 12.32 7.9 11.68 8.29 11.29L13.29 6.29C13.68 5.9 14.32 5.9 14.71 6.29C15.1 6.68 15.1 7.32 14.71 7.71L10.41 12Z" fillRule="evenodd" clipRule="evenodd" fill={color} />
        </svg>
    );
}

// Pagination next (ic_Chevron Right)
export function ChevronRightIcon({ width = 24, height = 24, color = "#BFBFBF", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M13.59 12L9.29 7.71C8.9 7.32 8.9 6.68 9.29 6.29C9.68 5.9 10.32 5.9 10.71 6.29L15.71 11.29C16.1 11.68 16.1 12.32 15.71 12.71L10.71 17.71C10.32 18.1 9.68 18.1 9.29 17.71C8.9 17.32 8.9 16.68 9.29 16.29L13.59 12Z" fillRule="evenodd" clipRule="evenodd" fill={color} />
        </svg>
    );
}

// Page size dropdown chevron-down (12px)
export function SelectChevronIcon({ width = 12, height = 12, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M3 4.5L6 7.5L9 4.5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Document Type card: Company Profile (reicon:office)
// Paths copied unchanged from the Figma section SVG; the viewBox points at the 24px icon frame.
export function OfficeIcon({ width = 24, height = 24, color = "#264886", ...props }) {
    return (
        <svg width={width} height={height} viewBox="20.328 21 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M33.3272 42.0007H40.6602C41.3962 42.0007 41.9942 41.4037 41.9942 40.6677V30.0007C41.9942 29.2647 41.3962 28.6677 40.6602 28.6677H34.6602C33.9242 28.6677 33.3272 29.2647 33.3272 30.0007V42.0007ZM33.3272 42.0007H29.3272M29.3272 42.0007V34.0007C29.3272 33.2647 28.7302 32.6677 27.9942 32.6677H23.9942C23.2582 32.6677 22.6602 33.2647 22.6602 34.0007V40.6677C22.6604 41.0213 22.8011 41.3603 23.0512 41.6103C23.3014 41.8603 23.6405 42.0007 23.9942 42.0007H29.3272ZM26.6602 29.3337V26.9317C26.6602 26.3717 27.0102 25.8727 27.5352 25.6797L34.8682 22.9917C35.0696 22.9178 35.286 22.8936 35.4988 22.9213C35.7117 22.9489 35.9147 23.0275 36.0906 23.1504C36.2665 23.2733 36.4102 23.4369 36.5093 23.6273C36.6085 23.8176 36.6602 24.0291 36.6602 24.2437V25.3337M36.6602 32.6677H38.6602M36.6602 36.0007H38.6602" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Document Type card: Business Profile (file-text)
// Paths copied unchanged from the Figma section SVG; the viewBox points at the 24px icon frame.
export function FileTextIcon({ width = 24, height = 24, color = "#264886", ...props }) {
    return (
        <svg width={width} height={height} viewBox="294.328 21 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M308.328 24V28C308.328 28.2652 308.433 28.5196 308.621 28.7071C308.809 28.8946 309.063 29 309.328 29H313.328" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M311.328 42H301.328C300.798 42 300.289 41.7893 299.914 41.4142C299.539 41.0391 299.328 40.5304 299.328 40V26C299.328 25.4696 299.539 24.9609 299.914 24.5858C300.289 24.2107 300.798 24 301.328 24H308.328L313.328 29V40C313.328 40.5304 313.117 41.0391 312.742 41.4142C312.367 41.7893 311.859 42 311.328 42Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M303.328 30H304.328" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M303.328 34H309.328" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M303.328 38H309.328" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Document Type card: Shareholder Analysis (iconoven:org-chart), grey because the card is disabled
// Paths copied unchanged from the Figma section SVG; the viewBox points at the 24px icon frame.
export function OrgChartIcon({ width = 24, height = 24, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="569.328 21 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M583.828 26.25C583.828 27.6307 582.709 28.75 581.328 28.75C579.947 28.75 578.828 27.6307 578.828 26.25C578.828 24.8693 579.947 23.75 581.328 23.75C582.709 23.75 583.828 24.8693 583.828 26.25Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M581.328 28.75V37.5M574.328 37.5V33.5C574.328 33.1022 574.486 32.7206 574.767 32.4393C575.049 32.158 575.43 32 575.828 32H586.828C587.226 32 587.607 32.158 587.889 32.4393C588.17 32.7206 588.328 33.1022 588.328 33.5V37.5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M576.578 39.75C576.578 40.9926 575.571 42 574.328 42C573.085 42 572.078 40.9926 572.078 39.75C572.078 38.5074 573.085 37.5 574.328 37.5C575.571 37.5 576.578 38.5074 576.578 39.75Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M583.578 39.75C583.578 40.9926 582.571 42 581.328 42C580.085 42 579.078 40.9926 579.078 39.75C579.078 38.5074 580.085 37.5 581.328 37.5C582.571 37.5 583.578 38.5074 583.578 39.75Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M590.578 39.75C590.578 40.9926 589.571 42 588.328 42C587.085 42 586.078 40.9926 586.078 39.75C586.078 38.5074 587.085 37.5 588.328 37.5C589.571 37.5 590.578 38.5074 590.578 39.75Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Search chips Edit link (tabler:edit, 20px)
export function EditIcon({ width = 20, height = 20, color = "#264886", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M7.4987 5.83203H4.9987C4.55667 5.83203 4.13275 6.00763 3.82019 6.32019C3.50763 6.63275 3.33203 7.05667 3.33203 7.4987V14.9987C3.33203 15.4407 3.50763 15.8646 3.82019 16.1772C4.13275 16.4898 4.55667 16.6654 4.9987 16.6654H12.4987C12.9407 16.6654 13.3646 16.4898 13.6772 16.1772C13.9898 15.8646 14.1654 15.4407 14.1654 14.9987V12.4987" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M7.5 12.4995H10L17.0833 5.4162C17.4149 5.08468 17.6011 4.63505 17.6011 4.1662C17.6011 3.69736 17.4149 3.24772 17.0833 2.9162C16.7518 2.58468 16.3022 2.39844 15.8333 2.39844C15.3645 2.39844 14.9149 2.58468 14.5833 2.9162L7.5 9.99954V12.4995Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M13.332 4.16602L15.832 6.66602" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Expanded section toggle (fluent:subtract-16-filled)
// Path copied unchanged from the Figma 24px button SVG; the viewBox points at the 14px icon frame
// (the button draws the #FAFAFA circle).
export function SubtractIcon({ width = 14, height = 14, color = "#161419", ...props }) {
    return (
        <svg width={width} height={height} viewBox="5 5 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M7.625 12C7.625 11.826 7.69414 11.659 7.81721 11.536C7.94028 11.4129 8.1072 11.3438 8.28125 11.3438H15.7188C15.8928 11.3438 16.0597 11.4129 16.1828 11.536C16.3059 11.659 16.375 11.826 16.375 12C16.375 12.174 16.3059 12.341 16.1828 12.464C16.0597 12.5871 15.8928 12.6562 15.7188 12.6562H8.28125C8.1072 12.6562 7.94028 12.5871 7.81721 12.464C7.69414 12.341 7.625 12.174 7.625 12Z" fill={color} />
        </svg>
    );
}

// Section dropdown chevron-down (20px, stroke 1.5)
export function DropdownChevronIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M5 7.5L10 12.5L15 7.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Date picker suffix (tabler calendar, 20px)
export function CalendarIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M4.9987 4.16699H14.9987C15.9192 4.16699 16.6654 4.91318 16.6654 5.83366V15.8337C16.6654 16.7541 15.9192 17.5003 14.9987 17.5003H4.9987C4.07822 17.5003 3.33203 16.7541 3.33203 15.8337V5.83366C3.33203 4.91318 4.07822 4.16699 4.9987 4.16699Z" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M13.332 2.5V5.83333" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M6.66406 2.5V5.83333" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M3.33203 9.16699H16.6654" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M9.16406 12.5H9.9974" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M10 12.5V15" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// ID Reference info (alert-circle turned upside down, 15px)
export function InfoCircleIcon({ width = 15, height = 15, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1.875 7.5C1.875 4.3934 4.3934 1.875 7.5 1.875C10.6066 1.875 13.125 4.3934 13.125 7.5C13.125 10.6066 10.6066 13.125 7.5 13.125C4.3934 13.125 1.875 10.6066 1.875 7.5Z" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M7.5 10L7.5 7.5" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M7.5 5L7.49375 5Z" fill={color} />
            <path d="M7.5 5L7.49375 5" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// Search Image upload illustration (pic, 64x70)
// Paths copied unchanged from the Figma upload box SVG; the viewBox points at the pic frame.
export function UploadPicIcon({ width = 64, height = 70, ...props }) {
    return (
        <svg width={width} height={height} viewBox="267 45 64 70" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M303.33 101.62C303.33 97.0625 307.815 92.8604 312.357 92.8604C313.053 92.8604 313.728 92.6843 314.375 92.8463C314.384 92.6473 314.389 91.4779 314.389 91.2771V45H275.073L267 53.3213V107.168H304.119C303.321 105.896 303.33 103.235 303.33 101.62Z" fill="url(#paint0_linear_7674_47226)" />
            <path d="M302.749 102.584C302.749 96.9047 307.331 92.3002 312.983 92.3002C313.292 92.3002 313.596 92.3152 313.9 92.3415V68.4961H267.977V106.188H303.395C302.967 105.036 302.748 103.815 302.749 102.584Z" fill="#FAFAFA" />
            <path d="M313.9 68.4962H267.488V53.2545L274.994 45.4893H313.9V68.4962V68.4962Z" fill="#FAFAFA" />
            <rect x="298.266" y="50.3848" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect x="298.266" y="53.8115" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect x="298.266" y="57.2373" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect opacity="0.5" x="298.266" y="60.6641" width="12.7023" height="0.979021" fill="#BFCFEB" fillOpacity="0.2" />
            <rect x="298.266" y="64.0908" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect x="298.266" y="67.5176" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect opacity="0.5" x="274.328" y="75.3496" width="12.7023" height="0.979021" fill="#BFCFEB" fillOpacity="0.2" />
            <rect x="274.328" y="78.7764" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect opacity="0.5" x="274.328" y="77.3076" width="32.7327" height="0.979021" fill="#4ADE80" />
            <rect opacity="0.5" x="274.328" y="84.6504" width="12.7023" height="0.979021" fill="#BFCFEB" fillOpacity="0.2" />
            <rect x="274.328" y="88.0771" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect x="274.328" y="86.1191" width="32.7327" height="0.979021" fill="#E0E0E0" />
            <rect opacity="0.5" x="274.328" y="93.4609" width="12.7023" height="0.979021" fill="#BFCFEB" fillOpacity="0.2" />
            <rect x="274.328" y="97.3779" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect x="274.328" y="95.4199" width="26.8702" height="0.979021" fill="#E0E0E0" />
            <path d="M294.36 69.965H271.398V49.8889L272.193 48.916H274.026H294.36V69.965V69.965Z" fill="#BFCFEB" fillOpacity="0.2" />
            <path d="M267.488 53.8109H275.305V45.4893L267.488 53.8109V53.8109Z" fill="url(#paint1_linear_7674_47226)" />
            <path d="M267.488 53.3214H274.817V45.4893L267.488 53.3214V53.3214Z" fill="#FAFAFA" />
            <g opacity="0.5">
                <path d="M322.208 115C327.065 115 331.002 111.055 331.002 106.189C331.002 101.323 327.065 97.3779 322.208 97.3779C317.351 97.3779 313.414 101.323 313.414 106.189C313.414 111.055 317.351 115 322.208 115Z" fill="url(#paint2_linear_7674_47226)" />
            </g>
            <path d="M322.208 114.021C326.795 114.021 330.513 110.405 330.513 105.944C330.513 101.483 326.795 97.8672 322.208 97.8672C317.621 97.8672 313.902 101.483 313.902 105.944C313.902 110.405 317.621 114.021 322.208 114.021Z" fill="#4ADE80" />
            <g opacity="0.5">
                <path d="M326.602 105.204H323.187V101.783H321.224V105.204H317.809V107.172H321.224V110.594H323.187V107.172H326.602V105.204V105.204Z" fill="url(#paint3_linear_7674_47226)" />
            </g>
            <rect x="321.23" y="102.272" width="1.95419" height="7.34265" fill="white" />
            <path d="M325.855 105.21V106.896H318.298V105.21H325.855Z" fill="white" />
            <path d="M312.611 105.536C312.611 100.978 317.096 96.7764 321.638 96.7764C322.334 96.7764 323.009 96.6003 323.656 96.7623C323.665 96.5633 323.67 95.3939 323.67 95.1932V48.916H284.355L276.281 57.2373V111.084H313.401C312.602 109.812 312.611 107.151 312.611 105.536Z" fill="url(#paint4_linear_7674_47226)" />
            <path d="M311.542 106.501C311.542 100.822 316.124 96.2172 321.776 96.2172C322.085 96.2172 322.389 96.2322 322.693 96.2585V72.4131H276.77V110.105H312.188C311.76 108.953 311.541 107.732 311.542 106.501V106.501Z" fill="white" />
            <path d="M323.182 72.4123H276.77V57.1705L284.275 49.4053H323.182V72.4123V72.4123Z" fill="white" />
            <rect x="307.547" y="54.3008" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect x="307.547" y="57.7275" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect x="307.547" y="61.1543" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect opacity="0.5" x="307.547" y="64.5801" width="12.7023" height="0.979021" fill="#BFCFEB" fillOpacity="0.2" />
            <rect x="307.547" y="68.0068" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect x="307.547" y="71.4336" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect opacity="0.5" x="283.609" y="79.2656" width="12.7023" height="0.979021" fill="#BFCFEB" fillOpacity="0.2" />
            <rect x="283.609" y="83.1816" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect opacity="0.5" x="283.609" y="81.2236" width="32.7327" height="0.979021" fill="#4ADE80" />
            <rect opacity="0.5" x="283.609" y="88.5664" width="12.7023" height="0.979021" fill="#BFCFEB" fillOpacity="0.2" />
            <rect x="283.609" y="91.9932" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect x="283.609" y="90.5244" width="32.7327" height="0.979021" fill="#E0E0E0" />
            <rect opacity="0.5" x="283.609" y="97.3779" width="12.7023" height="0.979021" fill="#BFCFEB" fillOpacity="0.2" />
            <rect x="283.609" y="101.294" width="12.7023" height="0.979021" fill="#E0E0E0" />
            <rect x="283.609" y="99.3359" width="26.8702" height="0.979021" fill="#E0E0E0" />
            <path d="M303.641 73.881H280.68V53.8049L281.475 52.832H283.307H303.641V73.881V73.881Z" fill="#BFCFEB" fillOpacity="0.2" />
            <path d="M276.77 57.7269H284.586V49.4053L276.77 57.7269V57.7269Z" fill="url(#paint5_linear_7674_47226)" />
            <path d="M276.77 57.2374H284.098V49.4053L276.77 57.2374V57.2374Z" fill="#FAFAFA" />
            <defs>
                <linearGradient id="paint0_linear_7674_47226" x1="314.388" y1="107.168" x2="314.388" y2="45" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#B3B3B3" stopOpacity="0.25" />
                    <stop offset="0.54" stopColor="#B3B3B3" stopOpacity="0.1" />
                    <stop offset="1" stopColor="#B3B3B3" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="paint1_linear_7674_47226" x1="275.305" y1="53.8109" x2="275.305" y2="45.4893" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#B3B3B3" stopOpacity="0.25" />
                    <stop offset="0.54" stopColor="#B3B3B3" stopOpacity="0.1" />
                    <stop offset="1" stopColor="#B3B3B3" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="paint2_linear_7674_47226" x1="331.002" y1="115" x2="331.002" y2="97.3779" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#808080" stopOpacity="0.25" />
                    <stop offset="0.54" stopColor="#808080" stopOpacity="0.12" />
                    <stop offset="1" stopColor="#808080" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="paint3_linear_7674_47226" x1="326.602" y1="110.594" x2="326.602" y2="101.783" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#808080" stopOpacity="0.25" />
                    <stop offset="0.54" stopColor="#808080" stopOpacity="0.12" />
                    <stop offset="1" stopColor="#808080" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="paint4_linear_7674_47226" x1="323.669" y1="111.084" x2="323.669" y2="48.916" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#B3B3B3" stopOpacity="0.25" />
                    <stop offset="0.54" stopColor="#B3B3B3" stopOpacity="0.1" />
                    <stop offset="1" stopColor="#B3B3B3" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="paint5_linear_7674_47226" x1="284.587" y1="57.7269" x2="284.587" y2="49.4053" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#B3B3B3" stopOpacity="0.25" />
                    <stop offset="0.54" stopColor="#B3B3B3" stopOpacity="0.1" />
                    <stop offset="1" stopColor="#B3B3B3" stopOpacity="0.05" />
                </linearGradient>
            </defs>
        </svg>
    );
}

// Search Image attached file remove (delete, 7.2x8 clipped in an 8px box)
export function DeleteIcon({ width = 8, height = 8, color = "#161419", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <g clipPath="url(#clip0_83247_261317)">
                <path d="M6.38398 2.46483V7.00115C6.38398 7.27442 6.27008 7.52246 6.08662 7.70204C5.90317 7.88189 5.65015 7.99357 5.37172 7.99357H1.82902C1.55029 7.99357 1.29729 7.88189 1.11412 7.70204C0.930673 7.52218 0.816763 7.27412 0.816763 7.00115V2.46483H0.799888C0.581923 2.46483 0.383818 2.3774 0.240433 2.23677C0.0970535 2.0962 0.0078125 1.90198 0.0078125 1.68829C0.0078125 1.47459 0.096992 1.28014 0.240433 1.13958C0.383812 0.999012 0.582148 0.911815 0.799888 0.911815H2.47974C2.52357 0.688242 2.63571 0.488624 2.79321 0.333698C2.99986 0.131095 3.2851 0.00585938 3.60039 0.00585938C3.91563 0.00585938 4.20091 0.131146 4.40757 0.333698C4.56531 0.488345 4.67722 0.688242 4.72104 0.911815H6.40089C6.61885 0.911815 6.81696 0.999017 6.96034 1.13958C7.10372 1.28015 7.19296 1.47459 7.19296 1.68807C7.19296 1.90205 7.10378 2.09621 6.96034 2.23677C6.81696 2.37734 6.61863 2.46483 6.40089 2.46483H6.38398ZM2.92828 0.911595H4.27272C4.23791 0.806126 4.17797 0.711742 4.1001 0.635109C3.97231 0.509823 3.7957 0.432271 3.60064 0.432271C3.40558 0.432271 3.22893 0.509821 3.10119 0.635109C3.02308 0.711683 2.96332 0.806065 2.92857 0.911595H2.92828ZM4.57768 3.95512C4.57768 3.83725 4.67518 3.74165 4.79542 3.74165C4.91566 3.74165 5.01292 3.83724 5.01292 3.95512V6.39395C5.01292 6.51182 4.91542 6.60742 4.79542 6.60742C4.67519 6.60742 4.57768 6.51183 4.57768 6.39395V3.95512ZM3.38296 3.54773C3.38296 3.42985 3.48046 3.33426 3.60046 3.33426C3.7207 3.33426 3.81796 3.42984 3.81796 3.54773V6.80126C3.81796 6.91913 3.72046 7.01473 3.60046 7.01473C3.48023 7.01473 3.38296 6.91914 3.38296 6.80126V3.54773ZM2.18794 3.95512C2.18794 3.83725 2.28544 3.74165 2.40544 3.74165C2.52568 3.74165 2.62318 3.83724 2.62318 3.95512V6.39395C2.62318 6.51182 2.52568 6.60742 2.40544 6.60742C2.2852 6.60742 2.18794 6.51183 2.18794 6.39395V3.95512ZM1.25202 2.46483V7.00115C1.25202 7.15654 1.31706 7.29786 1.42159 7.40062C1.52618 7.50316 1.67056 7.56687 1.82905 7.56687H5.37175C5.53024 7.56687 5.67439 7.50311 5.77921 7.40062C5.8838 7.29808 5.94879 7.15654 5.94879 7.00115V2.46483H1.25199H1.25202ZM6.40092 1.33845H0.799767C0.701739 1.33845 0.612508 1.37774 0.547993 1.44145C0.483247 1.50492 0.442934 1.59242 0.442934 1.68828C0.442934 1.78439 0.483247 1.87187 0.547993 1.93536C0.612739 1.99883 0.701982 2.03836 0.799767 2.03836H6.40107C6.4991 2.03836 6.58833 1.99883 6.65284 1.93536C6.71759 1.87188 6.7579 1.78439 6.7579 1.68852C6.7579 1.59241 6.71759 1.50493 6.65284 1.44145C6.5881 1.37797 6.49885 1.33845 6.40107 1.33845H6.40092Z" fill={color} />
            </g>
            <defs>
                <clipPath id="clip0_83247_261317">
                    <rect width="7.2" height="8" fill="white" />
                </clipPath>
            </defs>
        </svg>
    );
}

// Multiple Name row remove (cancel, 20px white circle with a 1px #09285F cross)
// Paths copied unchanged from the Figma frame SVG; the viewBox points at the 20px button.
export function CancelIcon({ width = 20, height = 20, color = "#09285F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="1401 348 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <rect x="1401" y="348" width="20" height="20" rx="10" fill="white" />
            <path d="M1413.79 355.013L1408.01 360.787" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M1408.01 355.013L1413.79 360.787" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

// sidebar Collapse / Expand button: Figma SVG, unchanged (viewBox crops the exported frame)
export function SidebarCollapseIcon(props) {
    return (
        <svg width="20" height="20" viewBox="28 912 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M37.4021 919.942L35.3437 922L37.4021 924.058C37.4843 924.135 37.5445 924.232 37.5761 924.34C37.6078 924.447 37.6099 924.562 37.5821 924.67C37.5542 924.779 37.4976 924.878 37.4181 924.958C37.3386 925.037 37.2392 925.093 37.1304 925.121C37.0217 925.149 36.9076 925.147 36.8 925.115C36.6924 925.084 36.5952 925.024 36.5187 924.942L34.0187 922.442C33.9017 922.324 33.8359 922.166 33.8359 922C33.8359 921.834 33.9017 921.676 34.0187 921.558L36.5187 919.058C36.5951 918.976 36.6923 918.916 36.8 918.884C36.9077 918.853 37.022 918.851 37.1307 918.878C37.2395 918.906 37.3388 918.963 37.418 919.042C37.4973 919.122 37.5537 919.221 37.5812 919.33C37.609 919.439 37.607 919.553 37.5755 919.66C37.5439 919.768 37.484 919.865 37.4021 919.942Z" fill="#979797" />
            <path d="M31.1224 913.667H44.8724C45.6774 913.667 46.3307 914.32 46.3307 915.125V928.875C46.3307 929.262 46.1771 929.633 45.9036 929.906C45.6301 930.18 45.2592 930.333 44.8724 930.333H31.1224C30.7356 930.333 30.3647 930.18 30.0912 929.906C29.8177 929.633 29.6641 929.262 29.6641 928.875V915.125C29.6641 914.32 30.3174 913.667 31.1224 913.667ZM30.9141 915.125V928.875C30.9141 928.99 31.0074 929.083 31.1224 929.083H40.4974V914.917H31.1224C31.0671 914.917 31.0142 914.939 30.9751 914.978C30.936 915.017 30.9141 915.07 30.9141 915.125ZM41.7474 929.083H44.8724C44.9276 929.083 44.9806 929.061 45.0197 929.022C45.0588 928.983 45.0807 928.93 45.0807 928.875V915.125C45.0807 915.07 45.0588 915.017 45.0197 914.978C44.9806 914.939 44.9276 914.917 44.8724 914.917H41.7474V929.083Z" fill="#979797" />
        </svg>
    );
}

// more menu: People: Figma SVG, unchanged (viewBox crops the exported frame)
export function PeopleIcon(props) {
    return (
        <svg width="20" height="20" viewBox="103 53 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M116.331 58.8333C116.331 60.6743 114.838 62.1667 112.997 62.1667C111.156 62.1667 109.664 60.6743 109.664 58.8333C109.664 56.9924 111.156 55.5 112.997 55.5C114.838 55.5 116.331 56.9924 116.331 58.8333Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M108 70.5V68.8333C108 67.9493 108.351 67.1014 108.976 66.4763C109.601 65.8512 110.449 65.5 111.333 65.5H114.667C115.551 65.5 116.399 65.8512 117.024 66.4763C117.649 67.1014 118 67.9493 118 68.8333V70.5H108Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

// more menu: App Center: Figma SVG, unchanged (viewBox crops the exported frame)
export function AppCenterIcon(props) {
    return (
        <svg width="20" height="20" viewBox="155 53 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M162.833 62.4075C161.675 61.9825 161.033 61.7408 160.625 61.1742C160.447 60.9324 160.32 60.6576 160.25 60.3658C160.075 59.6825 160.317 59.0158 160.758 57.8075L161.342 58.0242L161.925 58.2408C161.567 59.2242 161.375 59.7575 161.45 60.0742C161.483 60.2158 161.542 60.3408 161.625 60.4492C161.817 60.7075 162.325 60.8992 163.258 61.2408L163.342 61.2742C164.333 61.6408 164.858 61.8325 165.175 61.7492C165.308 61.7158 165.433 61.6575 165.55 61.5742C165.8 61.3825 166 60.8492 166.35 59.8908C166.717 58.8825 166.908 58.3492 166.833 58.0325C166.8 57.8908 166.742 57.7658 166.658 57.6575C166.467 57.3992 165.958 57.2075 165.025 56.8658L164.942 56.8325L164.801 56.7825C163.899 56.4558 163.409 56.2783 163.108 56.3575C162.974 56.3908 162.849 56.4492 162.733 56.5325C162.483 56.7242 162.283 57.2575 161.933 58.2158L161.342 58.0242L160.766 57.7825L160.774 57.7625C161.211 56.5833 161.452 55.93 162.016 55.5158C162.258 55.3408 162.516 55.2242 162.808 55.1408C163.491 54.9683 164.142 55.2017 165.298 55.6175L165.341 55.6325L165.466 55.6825C166.624 56.1075 167.266 56.3492 167.674 56.9158C167.849 57.1492 167.974 57.4242 168.049 57.7242C168.224 58.4075 167.983 59.0742 167.541 60.2825L167.535 60.2992C167.089 61.505 166.847 62.1592 166.283 62.5742C166.041 62.7492 165.783 62.8658 165.491 62.9492C165.341 62.9908 165.183 63.0075 165.024 63.0075C164.474 63.0075 163.874 62.7908 162.957 62.4575L162.833 62.4075ZM173.075 66.0575C172.942 65.3542 172.441 64.8492 171.504 63.9042L171.483 63.8825C170.574 62.9742 170.074 62.4825 169.383 62.3575C169.091 62.2992 168.808 62.2992 168.533 62.3575C167.83 62.4817 167.333 62.9742 166.404 63.895L166.383 63.9158C165.458 64.8408 164.949 65.3492 164.816 66.0658C164.766 66.3492 164.766 66.6325 164.816 66.9075C164.949 67.6158 165.458 68.1242 166.383 69.0492L166.416 69.0825L166.438 69.1033C167.333 69.99 167.83 70.4833 168.541 70.6158C168.674 70.6408 168.808 70.6492 168.949 70.6492C169.091 70.6492 169.233 70.6408 169.383 70.6158C170.078 70.4833 170.575 69.9908 171.503 69.0708L171.524 69.0492C172.449 68.1242 172.958 67.6158 173.091 66.9075C173.141 66.6325 173.141 66.3492 173.091 66.0658L173.075 66.0575ZM170.6 68.1992L170.56 68.2375C169.852 68.9383 169.46 69.325 169.158 69.3825C169.016 69.4075 168.883 69.4075 168.758 69.3825C168.438 69.3167 168.047 68.93 167.338 68.2283L167.299 68.1908L167.266 68.1575C166.516 67.4075 166.108 66.9992 166.049 66.6658C166.024 66.5408 166.024 66.4075 166.049 66.2742C166.108 65.955 166.511 65.5467 167.253 64.7958L167.291 64.7575L167.327 64.7225C168.038 64.0192 168.43 63.6308 168.758 63.5742C168.883 63.5492 168.999 63.5492 169.141 63.5742C169.461 63.6317 169.853 64.0192 170.588 64.7458L170.624 64.7825C171.374 65.5325 171.783 65.9492 171.841 66.2658C171.866 66.3992 171.866 66.5325 171.841 66.6575C171.783 66.9825 171.366 67.3992 170.591 68.1742L170.6 68.1992ZM162.933 64.6408C162.358 64.2492 161.667 64.2492 160.408 64.2492C159.15 64.2492 158.458 64.2492 157.9 64.6325C157.65 64.7908 157.433 65.0075 157.258 65.2658C156.875 65.8408 156.875 66.5325 156.875 67.7908C156.875 69.0492 156.875 69.7408 157.258 70.3075C157.433 70.5658 157.65 70.7825 157.892 70.9408C158.467 71.3325 159.158 71.3325 160.417 71.3325C161.675 71.3325 162.367 71.3325 162.925 70.9492C163.175 70.7908 163.392 70.5742 163.567 70.3158C163.95 69.7408 163.95 69.0492 163.95 67.7908C163.95 66.5325 163.95 65.8408 163.567 65.2742C163.392 65.0158 163.175 64.7992 162.933 64.6408ZM162.525 69.6242C162.45 69.7408 162.35 69.8325 162.233 69.9075C161.975 70.0825 161.417 70.0825 160.408 70.0825C159.4 70.0825 158.842 70.0825 158.567 69.8992C158.458 69.8325 158.367 69.7325 158.292 69.6158C158.117 69.3575 158.117 68.7658 158.117 67.7908C158.117 66.8158 158.117 66.2242 158.292 65.9575C158.367 65.8408 158.467 65.7492 158.583 65.6742C158.842 65.4992 159.4 65.4992 160.408 65.4992C161.417 65.4992 161.975 65.4992 162.25 65.6825C162.358 65.7492 162.45 65.8492 162.525 65.9658C162.7 66.2242 162.7 66.8158 162.7 67.7908C162.7 68.7658 162.7 69.3575 162.525 69.6242Z" fillRule="evenodd" clipRule="evenodd" fill="#161419" />
        </svg>
    );
}

// more menu: Settings: Figma SVG, unchanged (viewBox crops the exported frame)
export function SettingsIcon(props) {
    return (
        <svg width="20" height="20" viewBox="103 121 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M111.604 124.598C111.959 123.134 114.041 123.134 114.396 124.598C114.449 124.817 114.554 125.021 114.701 125.193C114.848 125.365 115.033 125.5 115.242 125.586C115.451 125.673 115.678 125.709 115.903 125.692C116.129 125.674 116.347 125.604 116.54 125.486C117.826 124.702 119.298 126.174 118.515 127.461C118.397 127.654 118.327 127.872 118.31 128.097C118.292 128.323 118.328 128.549 118.415 128.758C118.501 128.967 118.636 129.152 118.807 129.299C118.979 129.446 119.183 129.551 119.403 129.604C120.866 129.959 120.866 132.041 119.403 132.396C119.183 132.449 118.979 132.554 118.807 132.701C118.635 132.848 118.5 133.033 118.414 133.242C118.327 133.451 118.291 133.678 118.308 133.903C118.326 134.129 118.396 134.347 118.514 134.54C119.298 135.826 117.826 137.298 116.539 136.515C116.346 136.397 116.128 136.327 115.903 136.31C115.677 136.292 115.451 136.328 115.242 136.415C115.033 136.501 114.848 136.636 114.701 136.807C114.554 136.979 114.449 137.183 114.396 137.403C114.041 138.866 111.959 138.866 111.604 137.403C111.551 137.183 111.446 136.979 111.299 136.807C111.152 136.635 110.967 136.5 110.758 136.414C110.549 136.327 110.322 136.291 110.097 136.308C109.871 136.326 109.653 136.396 109.46 136.514C108.174 137.298 106.702 135.826 107.485 134.539C107.603 134.346 107.673 134.128 107.69 133.903C107.708 133.677 107.672 133.451 107.585 133.242C107.499 133.033 107.364 132.848 107.193 132.701C107.021 132.554 106.817 132.449 106.598 132.396C105.134 132.041 105.134 129.959 106.598 129.604C106.817 129.551 107.021 129.446 107.193 129.299C107.365 129.152 107.5 128.967 107.586 128.758C107.673 128.549 107.709 128.322 107.692 128.097C107.674 127.871 107.604 127.653 107.486 127.46C106.702 126.174 108.174 124.702 109.461 125.485C110.294 125.992 111.374 125.543 111.604 124.598Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M115.5 131C115.5 132.381 114.381 133.5 113 133.5C111.619 133.5 110.5 132.381 110.5 131C110.5 129.619 111.619 128.5 113 128.5C114.381 128.5 115.5 129.619 115.5 131Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

// more menu: Guidebook: Figma SVG, unchanged (viewBox crops the exported frame)
export function GuidebookIcon(props) {
    return (
        <svg width="20" height="20" viewBox="155 121 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M162.852 126.791C162.852 126.368 162.977 125.953 163.213 125.601C163.448 125.249 163.783 124.974 164.174 124.812C164.566 124.649 164.997 124.607 165.412 124.69C165.828 124.772 166.21 124.977 166.51 125.276C166.809 125.576 167.013 125.958 167.096 126.373C167.179 126.789 167.136 127.22 166.974 127.611C166.812 128.003 166.537 128.338 166.185 128.573C165.833 128.809 165.418 128.934 164.994 128.934V129.649M164.994 132.594C164.9 132.594 164.809 132.557 164.742 132.49C164.675 132.423 164.637 132.332 164.637 132.237C164.637 132.142 164.675 132.052 164.742 131.985C164.809 131.918 164.9 131.88 164.994 131.88C165.089 131.88 165.18 131.918 165.247 131.985C165.314 132.052 165.352 132.142 165.352 132.237C165.352 132.332 165.314 132.423 165.247 132.49C165.18 132.557 165.089 132.594 164.994 132.594Z" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M172.855 140.286H159.283C158.715 140.286 158.17 140.06 157.768 139.658C157.366 139.256 157.141 138.711 157.141 138.143C157.141 137.575 157.366 137.03 157.768 136.628C158.17 136.226 158.715 136 159.283 136H171.426M171.426 136C171.805 136 172.169 135.85 172.436 135.582C172.704 135.314 172.855 134.95 172.855 134.571V123.143C172.855 122.764 172.704 122.401 172.436 122.133C172.169 121.865 171.805 121.714 171.426 121.714H159.283C158.725 121.714 158.188 121.932 157.788 122.322C157.388 122.711 157.156 123.242 157.141 123.8V138.086M171.426 136V140.286" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

// user menu: user id row: Figma SVG, unchanged (viewBox crops the exported frame)
export function UserMenuUserIcon(props) {
    return (
        <svg width="12" height="12" viewBox="1320 197 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1328 200.5C1328 201.605 1327.1 202.5 1326 202.5C1324.9 202.5 1324 201.605 1324 200.5C1324 199.395 1324.9 198.5 1326 198.5C1327.1 198.5 1328 199.395 1328 200.5Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" stroke="#7F7F7F" />
            <path d="M1323 207.5V206.5C1323 205.97 1323.21 205.461 1323.59 205.086C1323.96 204.711 1324.47 204.5 1325 204.5H1327C1327.53 204.5 1328.04 204.711 1328.41 205.086C1328.79 205.461 1329 205.97 1329 206.5V207.5H1323Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" stroke="#7F7F7F" />
        </svg>
    );
}

// user menu: department row: Figma SVG, unchanged (viewBox crops the exported frame)
export function UserMenuBriefcaseIcon(props) {
    return (
        <svg width="12" height="12" viewBox="1320 219 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1330.5 225.628C1329.07 226.206 1327.54 226.502 1326 226.5C1324.41 226.5 1322.89 226.19 1321.5 225.628M1326 225H1326.01M1328 222V221C1328 220.735 1327.89 220.48 1327.71 220.293C1327.52 220.105 1327.27 220 1327 220H1325C1324.73 220 1324.48 220.105 1324.29 220.293C1324.11 220.48 1324 220.735 1324 221V222H1328ZM1322.5 229H1329.5C1329.77 229 1330.02 228.895 1330.21 228.707C1330.39 228.52 1330.5 228.265 1330.5 228V223C1330.5 222.735 1330.39 222.48 1330.21 222.293C1330.02 222.105 1329.77 222 1329.5 222H1322.5C1322.23 222 1321.98 222.105 1321.79 222.293C1321.61 222.48 1321.5 222.735 1321.5 223V228C1321.5 228.265 1321.61 228.52 1321.79 228.707C1321.98 228.895 1322.23 229 1322.5 229Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" stroke="#7F7F7F" />
        </svg>
    );
}

// user menu: branch row: Figma SVG, unchanged (viewBox crops the exported frame)
export function UserMenuMapPinIcon(props) {
    return (
        <svg width="12" height="12" viewBox="1320 241 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1327.5 246.5C1327.5 247.328 1326.83 248 1326 248C1325.17 248 1324.5 247.328 1324.5 246.5C1324.5 245.672 1325.17 245 1326 245C1326.83 245 1327.5 245.672 1327.5 246.5Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" stroke="#7F7F7F" />
            <path d="M1328.83 249.328L1326.71 251.45C1326.52 251.637 1326.27 251.743 1326 251.743C1325.74 251.743 1325.48 251.637 1325.29 251.45L1323.17 249.328C1322.61 248.769 1322.23 248.056 1322.08 247.28C1321.92 246.504 1322 245.7 1322.3 244.969C1322.61 244.238 1323.12 243.614 1323.78 243.174C1324.44 242.735 1325.21 242.5 1326 242.5C1326.79 242.5 1327.56 242.735 1328.22 243.174C1328.88 243.614 1329.39 244.238 1329.7 244.969C1330 245.7 1330.08 246.504 1329.92 247.28C1329.77 248.056 1329.39 248.769 1328.83 249.328V249.328Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" stroke="#7F7F7F" />
        </svg>
    );
}

// user menu: Log Out: Figma SVG, unchanged (viewBox crops the exported frame)
export function LogOutIcon(props) {
    return (
        <svg width="12" height="12" viewBox="1322 306 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1330.77 317.987H1332.61C1332.97 317.987 1333.33 317.841 1333.58 317.582C1333.84 317.323 1333.99 316.972 1333.99 316.605V307.395C1333.99 307.028 1333.84 306.677 1333.58 306.418C1333.33 306.159 1332.97 306.013 1332.61 306.013H1330.77C1330.51 306.013 1330.3 306.219 1330.3 306.474C1330.3 306.728 1330.51 306.934 1330.77 306.934H1332.61C1332.73 306.934 1332.85 306.983 1332.93 307.069C1333.02 307.155 1333.07 307.273 1333.07 307.395V316.605C1333.07 316.727 1333.02 316.845 1332.93 316.931C1332.85 317.017 1332.73 317.066 1332.61 317.066H1330.77C1330.51 317.066 1330.3 317.272 1330.3 317.526C1330.3 317.781 1330.51 317.987 1330.77 317.987V317.987ZM1328.27 312.461L1327.22 313.517C1327.04 313.696 1327.04 313.988 1327.22 314.168C1327.4 314.347 1327.69 314.347 1327.87 314.168L1329.71 312.326C1329.89 312.146 1329.89 311.854 1329.71 311.674L1327.87 309.832C1327.69 309.653 1327.4 309.653 1327.22 309.832C1327.04 310.012 1327.04 310.304 1327.22 310.483L1328.27 311.539H1322.48C1322.22 311.539 1322.02 311.746 1322.02 312C1322.02 312.254 1322.22 312.461 1322.48 312.461H1328.27Z" fillRule="evenodd" clipRule="evenodd" fill="#264886" />
        </svg>
    );
}

// chatbot header: Figma SVG, unchanged (viewBox crops the exported frame)
export function ChatbotIcon(props) {
    return (
        <svg width="20" height="20" viewBox="1146 56.5 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1164.96 66.5003C1164.96 71.4479 1160.95 75.4587 1156 75.4587C1151.05 75.4587 1147.04 71.4479 1147.04 66.5003C1147.04 61.5528 1151.05 57.542 1156 57.542C1160.95 57.542 1164.96 61.5528 1164.96 66.5003Z" strokeLinecap="round" strokeLinejoin="round" stroke="#8EABE0" />
            <path d="M1162.53 66.5002C1162.53 70.1036 1159.6 73.0248 1156 73.0248C1152.4 73.0248 1149.48 70.1036 1149.48 66.5002C1149.48 62.8967 1152.4 59.9756 1156 59.9756C1159.6 59.9756 1162.53 62.8967 1162.53 66.5002Z" strokeLinecap="round" strokeLinejoin="round" stroke="#BFCFEB" />
            <path d="M1160.11 66.4998C1160.11 68.7676 1158.27 70.6061 1156 70.6061C1153.73 70.6061 1151.89 68.7676 1151.89 66.4998C1151.89 64.232 1153.73 62.3936 1156 62.3936C1158.27 62.3936 1160.11 64.232 1160.11 66.4998Z" strokeLinecap="round" strokeLinejoin="round" stroke="#D5E4FF" />
        </svg>
    );
}

// chatbot header: refresh: Figma SVG, unchanged (viewBox crops the exported frame)
export function ChatRefreshIcon(props) {
    return (
        <svg width="14" height="14" viewBox="1563 59 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1573.3 62.7041C1572.81 62.2108 1572.21 61.8335 1571.56 61.6003C1570.91 61.3671 1570.21 61.2838 1569.52 61.3566C1567.38 61.5724 1565.61 63.3108 1565.38 65.4516C1565.05 68.2808 1567.24 70.6666 1570 70.6666C1570.88 70.6666 1571.74 70.4167 1572.49 69.9458C1573.23 69.4749 1573.83 68.8025 1574.21 68.0066C1574.39 67.6158 1574.11 67.1666 1573.68 67.1666C1573.47 67.1666 1573.26 67.2833 1573.17 67.4758C1572.83 68.2044 1572.25 68.7941 1571.53 69.1457C1570.81 69.4974 1569.98 69.5895 1569.2 69.4066C1567.91 69.1208 1566.86 68.0649 1566.59 66.7699C1566.47 66.2579 1566.47 65.7265 1566.59 65.2151C1566.71 64.7037 1566.94 64.2253 1567.27 63.8153C1567.6 63.4053 1568.01 63.0742 1568.49 62.8466C1568.96 62.6189 1569.48 62.5004 1570 62.4999C1570.97 62.4999 1571.83 62.9024 1572.46 63.5383L1571.58 64.4191C1571.21 64.7866 1571.47 65.4166 1571.99 65.4166H1574.08C1574.41 65.4166 1574.67 65.1541 1574.67 64.8333V62.7391C1574.67 62.2199 1574.04 61.9574 1573.67 62.3249L1573.3 62.7041Z" fill="#09285F" />
        </svg>
    );
}

// chatbot header: minimise: Figma SVG, unchanged (viewBox crops the exported frame)
export function ChatMinusIcon(props) {
    return (
        <svg width="14" height="14" viewBox="1593 59 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1595.92 66H1604.08" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke="#09285F" />
        </svg>
    );
}

// Batch Screening toolbar: Upload (mynaui:upload): Figma SVG, unchanged (viewBox crops the exported frame)
export function BatchUploadIcon(props) {
    return (
        <svg width="20" height="20" viewBox="1349 197 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1352.33 210.337V211.167C1352.33 211.83 1352.6 212.466 1353.06 212.934C1353.53 213.403 1354.17 213.667 1354.83 213.667H1363.17C1363.83 213.667 1364.46 213.403 1364.93 212.934C1365.4 212.466 1365.67 211.83 1365.67 211.167V210.333M1359 209.917V200.75M1356.08 203.667L1359 200.75L1361.92 203.667" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

// Batch Screening toolbar: template (proicons:document): Figma SVG, unchanged (viewBox crops the exported frame)
export function TemplateDocumentIcon(props) {
    return (
        <svg width="20" height="20" viewBox="1315 197 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1321.67 199.292H1328.33C1329.94 199.292 1331.25 200.598 1331.25 202.208V211.792C1331.25 213.403 1329.94 214.708 1328.33 214.708H1321.67C1320.06 214.708 1318.75 213.403 1318.75 211.792V202.208C1318.75 200.598 1320.06 199.292 1321.67 199.292Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1322.08 202.629H1327.92M1322.08 205.962H1327.92M1322.08 209.296H1325" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

// Batch Screening toolbar: Archive: Figma SVG, unchanged (viewBox crops the exported frame)
export function BatchArchiveToolIcon(props) {
    return (
        <svg width="20" height="20" viewBox="1281 197 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1285.17 200.333H1296.83C1297.75 200.333 1298.5 201.079 1298.5 202C1298.5 202.92 1297.75 203.667 1296.83 203.667H1285.17C1284.25 203.667 1283.5 202.92 1283.5 202C1283.5 201.079 1284.25 200.333 1285.17 200.333Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1285.17 203.667V212C1285.17 212.442 1285.34 212.866 1285.66 213.178C1285.97 213.491 1286.39 213.667 1286.83 213.667H1295.17C1295.61 213.667 1296.03 213.491 1296.35 213.178C1296.66 212.866 1296.83 212.442 1296.83 212V203.667" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1289.33 207H1292.67" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

// Batch row action: view file (lucide:file-scan): Figma SVG, unchanged (viewBox crops the exported frame)
export function FileScanIcon(props) {
    return (
        <svg width="18" height="18" viewBox="1366 306 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1380 313.5V311.25L1376.25 307.5H1369.5C1369.1 307.5 1368.72 307.658 1368.44 307.939C1368.16 308.221 1368 308.602 1368 309V321C1368 321.398 1368.16 321.779 1368.44 322.061C1368.72 322.342 1369.1 322.5 1369.5 322.5H1372.5" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1375.5 307.5V310.5C1375.5 310.898 1375.66 311.279 1375.94 311.561C1376.22 311.842 1376.6 312 1377 312H1380M1377 316.5C1376.6 316.5 1376.22 316.658 1375.94 316.939C1375.66 317.221 1375.5 317.602 1375.5 318M1380 316.5C1380.4 316.5 1380.78 316.658 1381.06 316.939C1381.34 317.221 1381.5 317.602 1381.5 318M1380 322.5C1380.4 322.5 1380.78 322.342 1381.06 322.061C1381.34 321.779 1381.5 321.398 1381.5 321M1377 322.5C1376.6 322.5 1376.22 322.342 1375.94 322.061C1375.66 321.779 1375.5 321.398 1375.5 321" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

// Batch row action: in progress (icon-park-outline:loading-one): Figma SVG, unchanged (viewBox crops the exported frame; gradient id renamed)
export function LoadingIcon(props) {
    return (
        <svg width="18" height="18" viewBox="1366 438 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1374 439.5V441M1377.75 440.505L1377 441.804M1380.49 443.25L1379.2 444M1381.5 447H1380M1380.49 450.75L1379.2 450M1377.75 453.495L1377 452.196M1374 454.5V453M1370.25 453.495L1371 452.196M1367.5 450.75L1368.8 450M1366.5 447H1368M1367.5 443.25L1368.8 444M1370.25 440.505L1371 441.804" strokeLinecap="round" strokeLinejoin="round" stroke="url(#batch-loading-gradient)" />
            <defs>
                <linearGradient id="batch-loading-gradient" x1="1381.42" y1="447" x2="1366.01" y2="447" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#161419" />
                    <stop offset="1" stopColor="#D9D9D9" />
                </linearGradient>
            </defs>
        </svg>
    );
}

// Batch row action: download (file-download): Figma SVG, unchanged (viewBox crops the exported frame)
export function FileDownloadIcon(props) {
    return (
        <svg width="18" height="18" viewBox="1353.5 570 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1363 572.25V575.25C1363 575.449 1363.08 575.64 1363.22 575.78C1363.36 575.921 1363.55 576 1363.75 576H1366.75" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1365.25 585.75H1357.75C1357.35 585.75 1356.97 585.592 1356.69 585.311C1356.41 585.029 1356.25 584.648 1356.25 584.25V573.75C1356.25 573.352 1356.41 572.971 1356.69 572.689C1356.97 572.408 1357.35 572.25 1357.75 572.25H1363L1366.75 576V584.25C1366.75 584.648 1366.59 585.029 1366.31 585.311C1366.03 585.592 1365.65 585.75 1365.25 585.75Z" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1361.5 578.25V582.75" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1359.25 580.5L1361.5 582.75L1363.75 580.5" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

// Batch row action: archive: Figma SVG, unchanged (viewBox crops the exported frame)
export function RowArchiveIcon(props) {
    return (
        <svg width="18" height="18" viewBox="1378.5 570 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1381.25 573H1391.75C1392.58 573 1393.25 573.672 1393.25 574.5C1393.25 575.328 1392.58 576 1391.75 576H1381.25C1380.42 576 1379.75 575.328 1379.75 574.5C1379.75 573.672 1380.42 573 1381.25 573Z" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1381.25 576V583.5C1381.25 583.898 1381.41 584.279 1381.69 584.561C1381.97 584.842 1382.35 585 1382.75 585H1390.25C1390.65 585 1391.03 584.842 1391.31 584.561C1391.59 584.279 1391.75 583.898 1391.75 583.5V576" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1385 579H1388" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

// Batch upload: All Done (Color/Tick): Figma SVG, unchanged (viewBox crops the exported frame)
export function UploadDoneIcon(props) {
    return (
        <svg width="80" height="80" viewBox="801 257.74 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M841 264.209C822.36 264.209 807.25 279.222 807.25 297.74C807.25 316.259 822.36 331.271 841 331.271C859.64 331.271 874.75 316.259 874.75 297.74C874.75 279.222 859.64 264.209 841 264.209Z" fillRule="evenodd" clipRule="evenodd" fill="#1A7D71" />
            <path d="M835.56 309.13L833.43 307.013L854.078 286.425C854.784 285.723 855.928 285.723 856.634 286.425L857.487 287.272C858.193 287.973 858.193 289.11 857.487 289.812L838.117 309.13C837.411 309.832 836.267 309.832 835.56 309.13Z" fillRule="evenodd" clipRule="evenodd" fill="white" />
            <path d="M840.245 307.013L838.114 309.13C837.408 309.832 836.263 309.832 835.557 309.13L827.073 300.701C826.366 299.999 826.366 298.862 827.073 298.16L827.925 297.314C828.631 296.612 829.776 296.612 830.482 297.314L840.245 307.013Z" fillRule="evenodd" clipRule="evenodd" fill="white" />
        </svg>
    );
}

// Upload validation: Error Found (Color/Exclamation point, Internal Upload template): Figma SVG, unchanged (viewBox crops the exported frame)
export function UploadErrorIcon(props) {
    return (
        <svg width="80" height="80" viewBox="801 258 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M841 264.25C822.36 264.25 807.25 279.36 807.25 298C807.25 316.64 822.36 331.75 841 331.75C859.64 331.75 874.75 316.64 874.75 298C874.75 279.36 859.64 264.25 841 264.25Z" fillRule="evenodd" clipRule="evenodd" fill="#E53935" />
            <path d="M842.377 307.643H841.171C840.173 307.643 839.363 306.833 839.363 305.835V282.933C839.363 281.934 840.173 281.125 841.171 281.125H842.377C843.375 281.125 844.185 281.934 844.185 282.933V305.835C844.185 306.833 843.375 307.643 842.377 307.643Z" fillRule="evenodd" clipRule="evenodd" fill="white" />
            <path d="M842.377 315.054H841.171C840.173 315.054 839.363 314.244 839.363 313.246V312.04C839.363 311.042 840.173 310.232 841.171 310.232H842.377C843.375 310.232 844.185 311.042 844.185 312.04V313.246C844.185 314.244 843.375 315.054 842.377 315.054Z" fillRule="evenodd" clipRule="evenodd" fill="white" />
        </svg>
    );
}

// Upload steps: finished step (tick + charm:tick): Figma SVG, unchanged (viewBox crops the exported frame)
export function StepDoneIcon(props) {
    return (
        <svg width="12" height="12" viewBox="667 150 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <circle cx="673" cy="156" r="6" fill="#264886" />
            <path d="M670.375 156.375L672.125 158.125L675.625 154.375" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
        </svg>
    );
}

// File preview header: Print (flowbite:printer-outline): Figma "Case Workflow > File Preview" SVG, unchanged (viewBox crops the exported frame)
export function PreviewPrintIcon(props) {
    return (
        <svg width="28" height="28" viewBox="667 21 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M686.186 42H689.168C689.477 42 689.774 41.877 689.993 41.6583C690.212 41.4395 690.335 41.1427 690.335 40.8333V35C690.335 34.6905 690.212 34.3938 689.993 34.175C689.774 33.9562 689.477 33.8333 689.168 33.8333H672.835C672.525 33.8333 672.228 33.9562 672.01 34.175C671.791 34.3938 671.668 34.6905 671.668 35V40.8333C671.668 41.1427 671.791 41.4395 672.01 41.6583C672.228 41.877 672.525 42 672.835 42H675.817M686.835 33.8333V26.8333C686.835 26.5239 686.712 26.2271 686.493 26.0083C686.274 25.7895 685.977 25.6666 685.668 25.6666H676.335C676.025 25.6666 675.728 25.7895 675.51 26.0083C675.291 26.2271 675.168 26.5239 675.168 26.8333V33.8333H686.835ZM675.168 38.5H686.835V43.1666C686.835 43.476 686.712 43.7728 686.493 43.9916C686.274 44.2104 685.977 44.3333 685.668 44.3333H676.335C676.025 44.3333 675.728 44.2104 675.51 43.9916C675.291 43.7728 675.168 43.476 675.168 43.1666V38.5Z" strokeWidth="1.3" strokeLinejoin="round" stroke="white" />
        </svg>
    );
}

// File preview header: Download: Figma "Case Workflow > File Preview" SVG, unchanged (viewBox crops the exported frame)
export function PreviewDownloadIcon(props) {
    return (
        <svg width="20" height="20" viewBox="715 25 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M715.023 39.6053V42.6754C715.023 43.2864 715.266 43.872 715.698 44.3034C716.13 44.7355 716.715 44.9781 717.326 44.9781H732.677C733.288 44.9781 733.873 44.7355 734.305 44.3034C734.737 43.872 734.98 43.2864 734.98 42.6754V39.6053C734.98 39.1816 734.636 38.8377 734.212 38.8377C733.788 38.8377 733.444 39.1816 733.444 39.6053V42.6754C733.444 42.8788 733.364 43.0746 733.22 43.218C733.076 43.3624 732.88 43.443 732.677 43.443H717.326C717.123 43.443 716.927 43.3624 716.783 43.218C716.639 43.0746 716.559 42.8788 716.559 42.6754V39.6053C716.559 39.1816 716.215 38.8377 715.791 38.8377C715.367 38.8377 715.023 39.1816 715.023 39.6053H715.023ZM724.234 35.4497L722.474 33.6899C722.175 33.3904 721.688 33.3904 721.389 33.6899C721.089 33.9892 721.089 34.4757 721.389 34.775L724.459 37.8452C724.758 38.1454 725.245 38.1454 725.544 37.8452L728.614 34.775C728.914 34.4757 728.914 33.9892 728.614 33.6899C728.315 33.3904 727.828 33.3904 727.529 33.6899L725.769 35.4497V25.7896C725.769 25.3659 725.425 25.0221 725.002 25.0221C724.578 25.0221 724.234 25.3659 724.234 25.7896V35.4497Z" fillRule="evenodd" clipRule="evenodd" fill="white" />
        </svg>
    );
}

// File preview header: Delete: Figma "Case Workflow > File Preview" SVG, unchanged (viewBox crops the exported frame)
export function PreviewDeleteIcon(props) {
    return (
        <svg width="18.2" height="20" viewBox="754.9 25 18.2 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M771.121 31.1628V42.5036C771.121 43.1868 770.833 43.8069 770.37 44.2558C769.907 44.7055 769.268 44.9846 768.565 44.9846H759.619C758.915 44.9846 758.276 44.7055 757.813 44.2558C757.35 43.8062 757.062 43.186 757.062 42.5036V31.1628H757.02C756.469 31.1628 755.969 30.9442 755.607 30.5927C755.245 30.2412 755.02 29.7557 755.02 29.2214C755.02 28.6872 755.245 28.2011 755.607 27.8497C755.969 27.4983 756.47 27.2803 757.02 27.2803H761.262C761.372 26.7213 761.656 26.2223 762.053 25.835C762.575 25.3285 763.296 25.0154 764.092 25.0154C764.888 25.0154 765.608 25.3286 766.13 25.835C766.528 26.2216 766.811 26.7213 766.922 27.2803H771.164C771.714 27.2803 772.214 27.4983 772.576 27.8497C772.938 28.2011 773.164 28.6872 773.164 29.2209C773.164 29.7559 772.939 30.2413 772.576 30.5927C772.214 30.9441 771.714 31.1628 771.164 31.1628H771.121ZM762.394 27.2797H765.789C765.702 27.016 765.55 26.7801 765.354 26.5885C765.031 26.2753 764.585 26.0814 764.092 26.0814C763.6 26.0814 763.154 26.2753 762.831 26.5885C762.634 26.7799 762.483 27.0159 762.395 27.2797H762.394ZM766.56 34.8885C766.56 34.5939 766.806 34.3549 767.109 34.3549C767.413 34.3549 767.659 34.5938 767.659 34.8885V40.9856C767.659 41.2803 767.412 41.5193 767.109 41.5193C766.806 41.5193 766.56 41.2803 766.56 40.9856V34.8885ZM763.543 33.8701C763.543 33.5754 763.789 33.3364 764.092 33.3364C764.396 33.3364 764.641 33.5753 764.641 33.8701V42.0039C764.641 42.2986 764.395 42.5375 764.092 42.5375C763.788 42.5375 763.543 42.2986 763.543 42.0039V33.8701ZM760.525 34.8885C760.525 34.5939 760.771 34.3549 761.074 34.3549C761.378 34.3549 761.624 34.5938 761.624 34.8885V40.9856C761.624 41.2803 761.378 41.5193 761.074 41.5193C760.771 41.5193 760.525 41.2803 760.525 40.9856V34.8885ZM758.161 31.1628V42.5036C758.161 42.8921 758.326 43.2454 758.59 43.5023C758.854 43.7586 759.218 43.9179 759.619 43.9179H768.565C768.965 43.9179 769.329 43.7585 769.594 43.5023C769.858 43.2459 770.022 42.8921 770.022 42.5036V31.1628H758.161H758.161ZM771.164 28.3469H757.019C756.772 28.3469 756.547 28.4451 756.384 28.6043C756.22 28.763 756.118 28.9818 756.118 29.2214C756.118 29.4617 756.22 29.6804 756.384 29.8391C756.547 29.9978 756.772 30.0966 757.019 30.0966H771.164C771.412 30.0966 771.637 29.9978 771.8 29.8391C771.963 29.6804 772.065 29.4617 772.065 29.222C772.065 28.9818 771.963 28.7631 771.8 28.6043C771.636 28.4457 771.411 28.3469 771.164 28.3469H771.164Z" fill="white" />
        </svg>
    );
}

// File preview header: close (cancel): Figma "Case Workflow > File Preview" SVG, unchanged (viewBox crops the exported frame)
export function PreviewCloseIcon(props) {
    return (
        <svg width="30" height="30" viewBox="1390 19 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1409 30L1401.22 37.7782" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
            <path d="M1401 30L1408.78 37.7782" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
        </svg>
    );
}

// File preview: zoom in (plus): Figma "Case Workflow > File Preview" SVG, unchanged (viewBox crops the exported frame)
export function ZoomInIcon(props) {
    return (
        <svg width="40" height="40" viewBox="1370 813 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1390 825V841" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1382 833H1398" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

// File preview: zoom out (minus): Figma "Case Workflow > File Preview" SVG, unchanged (viewBox crops the exported frame)
export function ZoomOutIcon(props) {
    return (
        <svg width="40" height="40" viewBox="1370 863 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1383 883H1398" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}
