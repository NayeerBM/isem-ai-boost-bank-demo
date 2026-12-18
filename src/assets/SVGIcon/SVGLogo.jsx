// Icons copied from Figma (KYC Screening frames, Copy as SVG).
// One component per icon, named after what it shows. Paths are unchanged,
// only moved to the icon frame origin. Default size and colour are Figma's;
// callers may override width/height/color. Decorative (aria-hidden).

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
