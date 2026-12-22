export function HomeIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M14.8263 18.958H5.1763C2.893 18.958 1.043 17.099 1.043 14.816V8.641C1.043 7.5077 1.743 6.0827 2.643 5.3827L7.1346 1.8827C8.4846 0.8327 10.643 0.7827 12.043 1.766L17.193 5.3743C18.1846 6.066 18.9596 7.5493 18.9596 8.7577V14.824C18.9596 17.099 17.1096 18.958 14.8263 18.958ZM7.9013 2.866L3.4096 6.366C2.818 6.8327 2.293 7.891 2.293 8.641V14.816C2.293 16.408 3.5846 17.708 5.1763 17.708H14.8263C16.418 17.708 17.7096 16.416 17.7096 14.824V8.7577C17.7096 7.9577 17.1346 6.8493 16.4763 6.3993L11.3263 2.791C10.3763 2.1243 8.8096 2.1577 7.9013 2.866Z" fill={color} />
            <path d="M10 15.625C9.6583 15.625 9.375 15.342 9.375 15V12.5C9.375 12.158 9.6583 11.875 10 11.875C10.3417 11.875 10.625 12.158 10.625 12.5V15C10.625 15.342 10.3417 15.625 10 15.625Z" fill={color} />
        </svg>
    );
}

export function BriefcaseIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M17.5 11.045C15.1171 12.009 12.5704 12.502 10 12.499C7.3475 12.499 4.8167 11.983 2.5 11.045M10 9.999H10.0083M13.3333 4.999V3.333C13.3333 2.891 13.1577 2.467 12.8452 2.154C12.5326 1.842 12.1087 1.666 11.6667 1.666H8.3333C7.8913 1.666 7.4674 1.842 7.1548 2.154C6.8423 2.467 6.6667 2.891 6.6667 3.333V4.999H13.3333ZM4.1667 16.666H15.8333C16.2754 16.666 16.6993 16.49 17.0118 16.178C17.3244 15.865 17.5 15.441 17.5 14.999V6.666C17.5 6.224 17.3244 5.8 17.0118 5.488C16.6993 5.175 16.2754 4.999 15.8333 4.999H4.1667C3.7246 4.999 3.3007 5.175 2.9882 5.488C2.6756 5.8 2.5 6.224 2.5 6.666V14.999C2.5 15.441 2.6756 15.865 2.9882 16.178C3.3007 16.49 3.7246 16.666 4.1667 16.666Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function ArchiveIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M4.1667 3.334H15.8333C16.7538 3.334 17.5 4.08 17.5 5.001C17.5 5.921 16.7538 6.667 15.8333 6.667H4.1667C3.2462 6.667 2.5 5.921 2.5 5.001C2.5 4.08 3.2462 3.334 4.1667 3.334Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M4.168 6.668V15.001C4.168 15.443 4.3436 15.867 4.6561 16.18C4.9687 16.492 5.3926 16.668 5.8346 16.668H14.168C14.61 16.668 15.0339 16.492 15.3465 16.18C15.659 15.867 15.8346 15.443 15.8346 15.001V6.668" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M8.332 10H11.6654" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function FolderIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M2.293 7.186V13.335C2.293 14.219 2.6442 15.067 3.2693 15.692C3.8944 16.318 4.7422 16.669 5.6263 16.669H14.3763C15.2604 16.669 16.1082 16.318 16.7333 15.692C17.3584 15.067 17.7096 14.219 17.7096 13.335V8.594C17.7096 7.71 17.3584 6.862 16.7333 6.237C16.1082 5.612 15.2604 5.26 14.3763 5.26H10.0013M2.293 7.186V5.832C2.293 5.169 2.5564 4.533 3.0252 4.064C3.494 3.595 4.1299 3.332 4.793 3.332H7.2096C7.4832 3.332 7.7542 3.386 8.007 3.49C8.2598 3.595 8.4895 3.749 8.683 3.942L10.0013 5.261L8.6863 6.576C8.4928 6.77 8.2631 6.923 8.0103 7.028C7.7575 7.132 7.4866 7.186 7.213 7.186H2.293Z" strokeWidth="1.2" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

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

export function EyeIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M11.6693 9.999C11.6693 10.919 10.9231 11.665 10.0026 11.665C9.0821 11.665 8.3359 10.919 8.3359 9.999C8.3359 9.078 9.0821 8.332 10.0026 8.332C10.9231 8.332 11.6693 9.078 11.6693 9.999Z" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M18.3346 9.999C16.1121 13.889 13.3346 15.833 10.0013 15.833C6.668 15.833 3.8905 13.889 1.668 9.999C3.8905 6.11 6.668 4.166 10.0013 4.166C13.3346 4.166 16.1121 6.11 18.3346 9.999Z" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function ClipboardListIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M7.5013 4.167H5.8346C5.3926 4.167 4.9687 4.342 4.6561 4.655C4.3436 4.967 4.168 5.391 4.168 5.833V15.833C4.168 16.275 4.3436 16.699 4.6561 17.012C4.9687 17.324 5.3926 17.5 5.8346 17.5H14.168C14.61 17.5 15.0339 17.324 15.3465 17.012C15.659 16.699 15.8346 16.275 15.8346 15.833V5.833C15.8346 5.391 15.659 4.967 15.3465 4.655C15.0339 4.342 14.61 4.167 14.168 4.167H12.5013M7.5013 4.167C7.5013 4.609 7.6769 5.033 7.9895 5.345C8.302 5.658 8.7259 5.833 9.168 5.833H10.8346C11.2767 5.833 11.7006 5.658 12.0131 5.345C12.3257 5.033 12.5013 4.609 12.5013 4.167M7.5013 4.167C7.5013 3.725 7.6769 3.301 7.9895 2.988C8.302 2.676 8.7259 2.5 9.168 2.5H10.8346C11.2767 2.5 11.7006 2.676 12.0131 2.988C12.3257 3.301 12.5013 3.725 12.5013 4.167M10.0013 10H12.5013M10.0013 13.333H12.5013M7.5013 10H7.5096M7.5013 13.333H7.5096" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function ChevronDownIcon({ width = 14, height = 14, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M3.5 5.25L7 8.75L10.5 5.25" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function BellIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M8.33 4.1667C8.33 3.7246 8.51 3.3007 8.82 2.9882C9.13 2.6756 9.56 2.5 10 2.5C10.44 2.5 10.86 2.6756 11.18 2.9882C11.49 3.3007 11.67 3.7246 11.67 4.1667C12.62 4.6192 13.44 5.3236 14.03 6.2044C14.61 7.0852 14.95 8.1092 15 9.1667V11.6667C15.06 12.1848 15.24 12.6809 15.53 13.1151C15.82 13.5493 16.21 13.9095 16.67 14.1667H3.33C3.79 13.9095 4.17 13.5493 4.46 13.1151C4.75 12.6809 4.94 12.1848 5 11.6667V9.1667C5.05 8.1092 5.38 7.0852 5.97 6.2044C6.56 5.3236 7.38 4.6192 8.33 4.1667" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M7.5 14.166V14.9993C7.5 15.6624 7.76 16.2983 8.23 16.7671C8.7 17.236 9.34 17.4993 10 17.4993C10.66 17.4993 11.3 17.236 11.77 16.7671C12.24 16.2983 12.5 15.6624 12.5 14.9993V14.166" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function MessageIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M3.33 17.4993V6.666C3.33 6.003 3.6 5.3671 4.06 4.8982C4.53 4.4294 5.17 4.166 5.83 4.166H14.17C14.83 4.166 15.46 4.4294 15.93 4.8982C16.4 5.3671 16.67 6.003 16.67 6.666V11.666C16.67 12.3291 16.4 12.9649 15.93 13.4338C15.46 13.9026 14.83 14.166 14.17 14.166H6.67L3.33 17.4993Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M6.66 7.5H13.33" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M6.66 10.832H11.66" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function AppsIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M17.5 16.25C17.5 15.9185 17.37 15.6005 17.13 15.3661C16.9 15.1317 16.58 15 16.25 15C15.92 15 15.6 15.1317 15.37 15.3661C15.13 15.6005 15 15.9185 15 16.25C15 16.5815 15.13 16.8995 15.37 17.1339C15.6 17.3683 15.92 17.5 16.25 17.5C16.58 17.5 16.9 17.3683 17.13 17.1339C17.37 16.8995 17.5 16.5815 17.5 16.25ZM11.25 16.25C11.25 15.9185 11.12 15.6005 10.88 15.3661C10.65 15.1317 10.33 15 10 15C9.67 15 9.35 15.1317 9.12 15.3661C8.88 15.6005 8.75 15.9185 8.75 16.25C8.75 16.5815 8.88 16.8995 9.12 17.1339C9.35 17.3683 9.67 17.5 10 17.5C10.33 17.5 10.65 17.3683 10.88 17.1339C11.12 16.8995 11.25 16.5815 11.25 16.25ZM5 16.25C5 15.9185 4.87 15.6005 4.63 15.3661C4.4 15.1317 4.08 15 3.75 15C3.42 15 3.1 15.1317 2.87 15.3661C2.63 15.6005 2.5 15.9185 2.5 16.25C2.5 16.5815 2.63 16.8995 2.87 17.1339C3.1 17.3683 3.42 17.5 3.75 17.5C4.08 17.5 4.4 17.3683 4.63 17.1339C4.87 16.8995 5 16.5815 5 16.25ZM17.5 10C17.5 9.6685 17.37 9.3505 17.13 9.1161C16.9 8.8817 16.58 8.75 16.25 8.75C15.92 8.75 15.6 8.8817 15.37 9.1161C15.13 9.3505 15 9.6685 15 10C15 10.3315 15.13 10.6495 15.37 10.8839C15.6 11.1183 15.92 11.25 16.25 11.25C16.58 11.25 16.9 11.1183 17.13 10.8839C17.37 10.6495 17.5 10.3315 17.5 10ZM17.5 3.75C17.5 3.4185 17.37 3.1005 17.13 2.8661C16.9 2.6317 16.58 2.5 16.25 2.5C15.92 2.5 15.6 2.6317 15.37 2.8661C15.13 3.1005 15 3.4185 15 3.75C15 4.0815 15.13 4.3995 15.37 4.6339C15.6 4.8683 15.92 5 16.25 5C16.58 5 16.9 4.8683 17.13 4.6339C17.37 4.3995 17.5 4.0815 17.5 3.75ZM11.25 10C11.25 9.6685 11.12 9.3505 10.88 9.1161C10.65 8.8817 10.33 8.75 10 8.75C9.67 8.75 9.35 8.8817 9.12 9.1161C8.88 9.3505 8.75 9.6685 8.75 10C8.75 10.3315 8.88 10.6495 9.12 10.8839C9.35 11.1183 9.67 11.25 10 11.25C10.33 11.25 10.65 11.1183 10.88 10.8839C11.12 10.6495 11.25 10.3315 11.25 10ZM11.25 3.75C11.25 3.4185 11.12 3.1005 10.88 2.8661C10.65 2.6317 10.33 2.5 10 2.5C9.67 2.5 9.35 2.6317 9.12 2.8661C8.88 3.1005 8.75 3.4185 8.75 3.75C8.75 4.0815 8.88 4.3995 9.12 4.6339C9.35 4.8683 9.67 5 10 5C10.33 5 10.65 4.8683 10.88 4.6339C11.12 4.3995 11.25 4.0815 11.25 3.75ZM5 10C5 9.6685 4.87 9.3505 4.63 9.1161C4.4 8.8817 4.08 8.75 3.75 8.75C3.42 8.75 3.1 8.8817 2.87 9.1161C2.63 9.3505 2.5 9.6685 2.5 10C2.5 10.3315 2.63 10.6495 2.87 10.8839C3.1 11.1183 3.42 11.25 3.75 11.25C4.08 11.25 4.4 11.1183 4.63 10.8839C4.87 10.6495 5 10.3315 5 10ZM5 3.75C5 3.4185 4.87 3.1005 4.63 2.8661C4.4 2.6317 4.08 2.5 3.75 2.5C3.42 2.5 3.1 2.6317 2.87 2.8661C2.63 3.1005 2.5 3.4185 2.5 3.75C2.5 4.0815 2.63 4.3995 2.87 4.6339C3.1 4.8683 3.42 5 3.75 5C4.08 5 4.4 4.8683 4.63 4.6339C4.87 4.3995 5 4.0815 5 3.75Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function UserMenuChevronIcon({ width = 12, height = 12, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M3 4.5L6 7.5L9 4.5" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function SettingConfigIcon({ width = 20, height = 20, color = "#161419", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M17.29 4.167H14.79M11.46 2.5V5.833M11.46 4.167H2.29M5.63 10H2.29M8.96 8.333V11.667M18.13 10H8.96M17.29 15.833H14.79M11.46 14.167V17.5M11.46 15.833H2.29" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function PlusIcon({ width = 14, height = 14, color = "#161419", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M10.501 7.583H7.585V10.499C7.585 10.654 7.523 10.802 7.414 10.912C7.304 11.021 7.156 11.083 7.001 11.083C6.847 11.083 6.698 11.021 6.589 10.912C6.479 10.802 6.418 10.654 6.418 10.499V7.583H3.501C3.347 7.583 3.198 7.521 3.089 7.412C2.979 7.302 2.918 7.154 2.918 6.999C2.918 6.845 2.979 6.696 3.089 6.587C3.198 6.477 3.347 6.416 3.501 6.416H6.418V3.499C6.418 3.345 6.479 3.196 6.589 3.087C6.698 2.977 6.847 2.916 7.001 2.916C7.156 2.916 7.304 2.977 7.414 3.087C7.523 3.196 7.585 3.345 7.585 3.499V6.416H10.501C10.656 6.416 10.804 6.477 10.914 6.587C11.023 6.696 11.085 6.845 11.085 6.999C11.085 7.154 11.023 7.302 10.914 7.412C10.804 7.521 10.656 7.583 10.501 7.583Z" fill={color} />
        </svg>
    );
}

export function SortIcon({ width = 18, height = 18, color = "#BFBFBF", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M9.397 2.602C9.292 2.497 9.149 2.438 9 2.438C8.85 2.438 8.707 2.497 8.602 2.602L5.602 5.602C5.497 5.707 5.438 5.85 5.438 6C5.438 6.149 5.497 6.292 5.602 6.397H12.397C12.502 6.292 12.562 6.149 12.562 6C12.562 5.85 12.502 5.707 12.397 5.602L9.397 2.602ZM12.397 12.397C12.502 12.292 12.562 12.149 12.562 12C12.562 11.85 12.502 11.707 12.397 11.602H5.602C5.497 11.707 5.438 11.85 5.438 12C5.438 12.149 5.497 12.292 5.602 12.397L8.602 15.397C8.707 15.502 8.85 15.562 9 15.562C9.149 15.562 9.292 15.502 9.397 15.397L12.397 12.397Z" fill={color} />
        </svg>
    );
}

export function ViewIcon({ width = 18, height = 18, color = "#161419", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M10.5 9C10.5 9.828 9.83 10.5 9 10.5C8.17 10.5 7.5 9.828 7.5 9C7.5 8.172 8.17 7.5 9 7.5C9.83 7.5 10.5 8.172 10.5 9Z" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M16.5 9C14.5 12.5 12 14.25 9 14.25C6 14.25 3.5 12.5 1.5 9C3.5 5.5 6 3.75 9 3.75C12 3.75 14.5 5.5 16.5 9Z" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function FilterIcon({ width = 20, height = 20, color = "#161419", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M3.75 5.834H16.25M5.83 10.001H14.17M8.33 14.167H11.67" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function SearchIcon({ width = 20, height = 20, color = "#161419", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <circle cx="9.81" cy="9.805" r="7.49047" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M15.02 15.404L17.95 18.333" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function ChevronLeftIcon({ width = 24, height = 24, color = "#D9D9D9", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M10.41 12L14.71 16.29C15.1 16.68 15.1 17.32 14.71 17.71C14.32 18.1 13.68 18.1 13.29 17.71L8.29 12.71C7.9 12.32 7.9 11.68 8.29 11.29L13.29 6.29C13.68 5.9 14.32 5.9 14.71 6.29C15.1 6.68 15.1 7.32 14.71 7.71L10.41 12Z" fillRule="evenodd" clipRule="evenodd" fill={color} />
        </svg>
    );
}

export function ChevronRightIcon(props) {
    return (
        <svg width="14" height="14" viewBox="984 455.5 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M988.68 465L991.68 462L988.68 459" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke="#264886" />
        </svg>
    );
}

export function SelectChevronIcon({ width = 12, height = 12, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M3 4.5L6 7.5L9 4.5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function OfficeIcon({ width = 24, height = 24, color = "#264886", ...props }) {
    return (
        <svg width={width} height={height} viewBox="20.328 21 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M33.3272 42.0007H40.6602C41.3962 42.0007 41.9942 41.4037 41.9942 40.6677V30.0007C41.9942 29.2647 41.3962 28.6677 40.6602 28.6677H34.6602C33.9242 28.6677 33.3272 29.2647 33.3272 30.0007V42.0007ZM33.3272 42.0007H29.3272M29.3272 42.0007V34.0007C29.3272 33.2647 28.7302 32.6677 27.9942 32.6677H23.9942C23.2582 32.6677 22.6602 33.2647 22.6602 34.0007V40.6677C22.6604 41.0213 22.8011 41.3603 23.0512 41.6103C23.3014 41.8603 23.6405 42.0007 23.9942 42.0007H29.3272ZM26.6602 29.3337V26.9317C26.6602 26.3717 27.0102 25.8727 27.5352 25.6797L34.8682 22.9917C35.0696 22.9178 35.286 22.8936 35.4988 22.9213C35.7117 22.9489 35.9147 23.0275 36.0906 23.1504C36.2665 23.2733 36.4102 23.4369 36.5093 23.6273C36.6085 23.8176 36.6602 24.0291 36.6602 24.2437V25.3337M36.6602 32.6677H38.6602M36.6602 36.0007H38.6602" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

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

export function EditIcon({ width = 20, height = 20, color = "#264886", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M7.4987 5.83203H4.9987C4.55667 5.83203 4.13275 6.00763 3.82019 6.32019C3.50763 6.63275 3.33203 7.05667 3.33203 7.4987V14.9987C3.33203 15.4407 3.50763 15.8646 3.82019 16.1772C4.13275 16.4898 4.55667 16.6654 4.9987 16.6654H12.4987C12.9407 16.6654 13.3646 16.4898 13.6772 16.1772C13.9898 15.8646 14.1654 15.4407 14.1654 14.9987V12.4987" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M7.5 12.4995H10L17.0833 5.4162C17.4149 5.08468 17.6011 4.63505 17.6011 4.1662C17.6011 3.69736 17.4149 3.24772 17.0833 2.9162C16.7518 2.58468 16.3022 2.39844 15.8333 2.39844C15.3645 2.39844 14.9149 2.58468 14.5833 2.9162L7.5 9.99954V12.4995Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M13.332 4.16602L15.832 6.66602" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function SubtractIcon({ width = 14, height = 14, color = "#161419", ...props }) {
    return (
        <svg width={width} height={height} viewBox="5 5 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M7.625 12C7.625 11.826 7.69414 11.659 7.81721 11.536C7.94028 11.4129 8.1072 11.3438 8.28125 11.3438H15.7188C15.8928 11.3438 16.0597 11.4129 16.1828 11.536C16.3059 11.659 16.375 11.826 16.375 12C16.375 12.174 16.3059 12.341 16.1828 12.464C16.0597 12.5871 15.8928 12.6562 15.7188 12.6562H8.28125C8.1072 12.6562 7.94028 12.5871 7.81721 12.464C7.69414 12.341 7.625 12.174 7.625 12Z" fill={color} />
        </svg>
    );
}

export function DropdownChevronIcon({ width = 20, height = 20, color = "#7F7F7F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M5 7.5L10 12.5L15 7.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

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

export function CancelIcon({ width = 20, height = 20, color = "#09285F", ...props }) {
    return (
        <svg width={width} height={height} viewBox="1401 348 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <rect x="1401" y="348" width="20" height="20" rx="10" fill="white" />
            <path d="M1413.79 355.013L1408.01 360.787" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
            <path d="M1408.01 355.013L1413.79 360.787" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
        </svg>
    );
}

export function SidebarCollapseIcon(props) {
    return (
        <svg width="20" height="20" viewBox="28 912 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M37.4021 919.942L35.3437 922L37.4021 924.058C37.4843 924.135 37.5445 924.232 37.5761 924.34C37.6078 924.447 37.6099 924.562 37.5821 924.67C37.5542 924.779 37.4976 924.878 37.4181 924.958C37.3386 925.037 37.2392 925.093 37.1304 925.121C37.0217 925.149 36.9076 925.147 36.8 925.115C36.6924 925.084 36.5952 925.024 36.5187 924.942L34.0187 922.442C33.9017 922.324 33.8359 922.166 33.8359 922C33.8359 921.834 33.9017 921.676 34.0187 921.558L36.5187 919.058C36.5951 918.976 36.6923 918.916 36.8 918.884C36.9077 918.853 37.022 918.851 37.1307 918.878C37.2395 918.906 37.3388 918.963 37.418 919.042C37.4973 919.122 37.5537 919.221 37.5812 919.33C37.609 919.439 37.607 919.553 37.5755 919.66C37.5439 919.768 37.484 919.865 37.4021 919.942Z" fill="#979797" />
            <path d="M31.1224 913.667H44.8724C45.6774 913.667 46.3307 914.32 46.3307 915.125V928.875C46.3307 929.262 46.1771 929.633 45.9036 929.906C45.6301 930.18 45.2592 930.333 44.8724 930.333H31.1224C30.7356 930.333 30.3647 930.18 30.0912 929.906C29.8177 929.633 29.6641 929.262 29.6641 928.875V915.125C29.6641 914.32 30.3174 913.667 31.1224 913.667ZM30.9141 915.125V928.875C30.9141 928.99 31.0074 929.083 31.1224 929.083H40.4974V914.917H31.1224C31.0671 914.917 31.0142 914.939 30.9751 914.978C30.936 915.017 30.9141 915.07 30.9141 915.125ZM41.7474 929.083H44.8724C44.9276 929.083 44.9806 929.061 45.0197 929.022C45.0588 928.983 45.0807 928.93 45.0807 928.875V915.125C45.0807 915.07 45.0588 915.017 45.0197 914.978C44.9806 914.939 44.9276 914.917 44.8724 914.917H41.7474V929.083Z" fill="#979797" />
        </svg>
    );
}

export function PeopleIcon(props) {
    return (
        <svg width="20" height="20" viewBox="103 53 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M116.331 58.8333C116.331 60.6743 114.838 62.1667 112.997 62.1667C111.156 62.1667 109.664 60.6743 109.664 58.8333C109.664 56.9924 111.156 55.5 112.997 55.5C114.838 55.5 116.331 56.9924 116.331 58.8333Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M108 70.5V68.8333C108 67.9493 108.351 67.1014 108.976 66.4763C109.601 65.8512 110.449 65.5 111.333 65.5H114.667C115.551 65.5 116.399 65.8512 117.024 66.4763C117.649 67.1014 118 67.9493 118 68.8333V70.5H108Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

export function AppCenterIcon(props) {
    return (
        <svg width="20" height="20" viewBox="155 53 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M162.833 62.4075C161.675 61.9825 161.033 61.7408 160.625 61.1742C160.447 60.9324 160.32 60.6576 160.25 60.3658C160.075 59.6825 160.317 59.0158 160.758 57.8075L161.342 58.0242L161.925 58.2408C161.567 59.2242 161.375 59.7575 161.45 60.0742C161.483 60.2158 161.542 60.3408 161.625 60.4492C161.817 60.7075 162.325 60.8992 163.258 61.2408L163.342 61.2742C164.333 61.6408 164.858 61.8325 165.175 61.7492C165.308 61.7158 165.433 61.6575 165.55 61.5742C165.8 61.3825 166 60.8492 166.35 59.8908C166.717 58.8825 166.908 58.3492 166.833 58.0325C166.8 57.8908 166.742 57.7658 166.658 57.6575C166.467 57.3992 165.958 57.2075 165.025 56.8658L164.942 56.8325L164.801 56.7825C163.899 56.4558 163.409 56.2783 163.108 56.3575C162.974 56.3908 162.849 56.4492 162.733 56.5325C162.483 56.7242 162.283 57.2575 161.933 58.2158L161.342 58.0242L160.766 57.7825L160.774 57.7625C161.211 56.5833 161.452 55.93 162.016 55.5158C162.258 55.3408 162.516 55.2242 162.808 55.1408C163.491 54.9683 164.142 55.2017 165.298 55.6175L165.341 55.6325L165.466 55.6825C166.624 56.1075 167.266 56.3492 167.674 56.9158C167.849 57.1492 167.974 57.4242 168.049 57.7242C168.224 58.4075 167.983 59.0742 167.541 60.2825L167.535 60.2992C167.089 61.505 166.847 62.1592 166.283 62.5742C166.041 62.7492 165.783 62.8658 165.491 62.9492C165.341 62.9908 165.183 63.0075 165.024 63.0075C164.474 63.0075 163.874 62.7908 162.957 62.4575L162.833 62.4075ZM173.075 66.0575C172.942 65.3542 172.441 64.8492 171.504 63.9042L171.483 63.8825C170.574 62.9742 170.074 62.4825 169.383 62.3575C169.091 62.2992 168.808 62.2992 168.533 62.3575C167.83 62.4817 167.333 62.9742 166.404 63.895L166.383 63.9158C165.458 64.8408 164.949 65.3492 164.816 66.0658C164.766 66.3492 164.766 66.6325 164.816 66.9075C164.949 67.6158 165.458 68.1242 166.383 69.0492L166.416 69.0825L166.438 69.1033C167.333 69.99 167.83 70.4833 168.541 70.6158C168.674 70.6408 168.808 70.6492 168.949 70.6492C169.091 70.6492 169.233 70.6408 169.383 70.6158C170.078 70.4833 170.575 69.9908 171.503 69.0708L171.524 69.0492C172.449 68.1242 172.958 67.6158 173.091 66.9075C173.141 66.6325 173.141 66.3492 173.091 66.0658L173.075 66.0575ZM170.6 68.1992L170.56 68.2375C169.852 68.9383 169.46 69.325 169.158 69.3825C169.016 69.4075 168.883 69.4075 168.758 69.3825C168.438 69.3167 168.047 68.93 167.338 68.2283L167.299 68.1908L167.266 68.1575C166.516 67.4075 166.108 66.9992 166.049 66.6658C166.024 66.5408 166.024 66.4075 166.049 66.2742C166.108 65.955 166.511 65.5467 167.253 64.7958L167.291 64.7575L167.327 64.7225C168.038 64.0192 168.43 63.6308 168.758 63.5742C168.883 63.5492 168.999 63.5492 169.141 63.5742C169.461 63.6317 169.853 64.0192 170.588 64.7458L170.624 64.7825C171.374 65.5325 171.783 65.9492 171.841 66.2658C171.866 66.3992 171.866 66.5325 171.841 66.6575C171.783 66.9825 171.366 67.3992 170.591 68.1742L170.6 68.1992ZM162.933 64.6408C162.358 64.2492 161.667 64.2492 160.408 64.2492C159.15 64.2492 158.458 64.2492 157.9 64.6325C157.65 64.7908 157.433 65.0075 157.258 65.2658C156.875 65.8408 156.875 66.5325 156.875 67.7908C156.875 69.0492 156.875 69.7408 157.258 70.3075C157.433 70.5658 157.65 70.7825 157.892 70.9408C158.467 71.3325 159.158 71.3325 160.417 71.3325C161.675 71.3325 162.367 71.3325 162.925 70.9492C163.175 70.7908 163.392 70.5742 163.567 70.3158C163.95 69.7408 163.95 69.0492 163.95 67.7908C163.95 66.5325 163.95 65.8408 163.567 65.2742C163.392 65.0158 163.175 64.7992 162.933 64.6408ZM162.525 69.6242C162.45 69.7408 162.35 69.8325 162.233 69.9075C161.975 70.0825 161.417 70.0825 160.408 70.0825C159.4 70.0825 158.842 70.0825 158.567 69.8992C158.458 69.8325 158.367 69.7325 158.292 69.6158C158.117 69.3575 158.117 68.7658 158.117 67.7908C158.117 66.8158 158.117 66.2242 158.292 65.9575C158.367 65.8408 158.467 65.7492 158.583 65.6742C158.842 65.4992 159.4 65.4992 160.408 65.4992C161.417 65.4992 161.975 65.4992 162.25 65.6825C162.358 65.7492 162.45 65.8492 162.525 65.9658C162.7 66.2242 162.7 66.8158 162.7 67.7908C162.7 68.7658 162.7 69.3575 162.525 69.6242Z" fillRule="evenodd" clipRule="evenodd" fill="#161419" />
        </svg>
    );
}

export function SettingsIcon(props) {
    return (
        <svg width="20" height="20" viewBox="103 121 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M111.604 124.598C111.959 123.134 114.041 123.134 114.396 124.598C114.449 124.817 114.554 125.021 114.701 125.193C114.848 125.365 115.033 125.5 115.242 125.586C115.451 125.673 115.678 125.709 115.903 125.692C116.129 125.674 116.347 125.604 116.54 125.486C117.826 124.702 119.298 126.174 118.515 127.461C118.397 127.654 118.327 127.872 118.31 128.097C118.292 128.323 118.328 128.549 118.415 128.758C118.501 128.967 118.636 129.152 118.807 129.299C118.979 129.446 119.183 129.551 119.403 129.604C120.866 129.959 120.866 132.041 119.403 132.396C119.183 132.449 118.979 132.554 118.807 132.701C118.635 132.848 118.5 133.033 118.414 133.242C118.327 133.451 118.291 133.678 118.308 133.903C118.326 134.129 118.396 134.347 118.514 134.54C119.298 135.826 117.826 137.298 116.539 136.515C116.346 136.397 116.128 136.327 115.903 136.31C115.677 136.292 115.451 136.328 115.242 136.415C115.033 136.501 114.848 136.636 114.701 136.807C114.554 136.979 114.449 137.183 114.396 137.403C114.041 138.866 111.959 138.866 111.604 137.403C111.551 137.183 111.446 136.979 111.299 136.807C111.152 136.635 110.967 136.5 110.758 136.414C110.549 136.327 110.322 136.291 110.097 136.308C109.871 136.326 109.653 136.396 109.46 136.514C108.174 137.298 106.702 135.826 107.485 134.539C107.603 134.346 107.673 134.128 107.69 133.903C107.708 133.677 107.672 133.451 107.585 133.242C107.499 133.033 107.364 132.848 107.193 132.701C107.021 132.554 106.817 132.449 106.598 132.396C105.134 132.041 105.134 129.959 106.598 129.604C106.817 129.551 107.021 129.446 107.193 129.299C107.365 129.152 107.5 128.967 107.586 128.758C107.673 128.549 107.709 128.322 107.692 128.097C107.674 127.871 107.604 127.653 107.486 127.46C106.702 126.174 108.174 124.702 109.461 125.485C110.294 125.992 111.374 125.543 111.604 124.598Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M115.5 131C115.5 132.381 114.381 133.5 113 133.5C111.619 133.5 110.5 132.381 110.5 131C110.5 129.619 111.619 128.5 113 128.5C114.381 128.5 115.5 129.619 115.5 131Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

export function GuidebookIcon(props) {
    return (
        <svg width="20" height="20" viewBox="155 121 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M162.852 126.791C162.852 126.368 162.977 125.953 163.213 125.601C163.448 125.249 163.783 124.974 164.174 124.812C164.566 124.649 164.997 124.607 165.412 124.69C165.828 124.772 166.21 124.977 166.51 125.276C166.809 125.576 167.013 125.958 167.096 126.373C167.179 126.789 167.136 127.22 166.974 127.611C166.812 128.003 166.537 128.338 166.185 128.573C165.833 128.809 165.418 128.934 164.994 128.934V129.649M164.994 132.594C164.9 132.594 164.809 132.557 164.742 132.49C164.675 132.423 164.637 132.332 164.637 132.237C164.637 132.142 164.675 132.052 164.742 131.985C164.809 131.918 164.9 131.88 164.994 131.88C165.089 131.88 165.18 131.918 165.247 131.985C165.314 132.052 165.352 132.142 165.352 132.237C165.352 132.332 165.314 132.423 165.247 132.49C165.18 132.557 165.089 132.594 164.994 132.594Z" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M172.855 140.286H159.283C158.715 140.286 158.17 140.06 157.768 139.658C157.366 139.256 157.141 138.711 157.141 138.143C157.141 137.575 157.366 137.03 157.768 136.628C158.17 136.226 158.715 136 159.283 136H171.426M171.426 136C171.805 136 172.169 135.85 172.436 135.582C172.704 135.314 172.855 134.95 172.855 134.571V123.143C172.855 122.764 172.704 122.401 172.436 122.133C172.169 121.865 171.805 121.714 171.426 121.714H159.283C158.725 121.714 158.188 121.932 157.788 122.322C157.388 122.711 157.156 123.242 157.141 123.8V138.086M171.426 136V140.286" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

export function UserMenuUserIcon(props) {
    return (
        <svg width="12" height="12" viewBox="1320 197 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1328 200.5C1328 201.605 1327.1 202.5 1326 202.5C1324.9 202.5 1324 201.605 1324 200.5C1324 199.395 1324.9 198.5 1326 198.5C1327.1 198.5 1328 199.395 1328 200.5Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" stroke="#7F7F7F" />
            <path d="M1323 207.5V206.5C1323 205.97 1323.21 205.461 1323.59 205.086C1323.96 204.711 1324.47 204.5 1325 204.5H1327C1327.53 204.5 1328.04 204.711 1328.41 205.086C1328.79 205.461 1329 205.97 1329 206.5V207.5H1323Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" stroke="#7F7F7F" />
        </svg>
    );
}

export function UserMenuBriefcaseIcon(props) {
    return (
        <svg width="12" height="12" viewBox="1320 219 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1330.5 225.628C1329.07 226.206 1327.54 226.502 1326 226.5C1324.41 226.5 1322.89 226.19 1321.5 225.628M1326 225H1326.01M1328 222V221C1328 220.735 1327.89 220.48 1327.71 220.293C1327.52 220.105 1327.27 220 1327 220H1325C1324.73 220 1324.48 220.105 1324.29 220.293C1324.11 220.48 1324 220.735 1324 221V222H1328ZM1322.5 229H1329.5C1329.77 229 1330.02 228.895 1330.21 228.707C1330.39 228.52 1330.5 228.265 1330.5 228V223C1330.5 222.735 1330.39 222.48 1330.21 222.293C1330.02 222.105 1329.77 222 1329.5 222H1322.5C1322.23 222 1321.98 222.105 1321.79 222.293C1321.61 222.48 1321.5 222.735 1321.5 223V228C1321.5 228.265 1321.61 228.52 1321.79 228.707C1321.98 228.895 1322.23 229 1322.5 229Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" stroke="#7F7F7F" />
        </svg>
    );
}

export function UserMenuMapPinIcon(props) {
    return (
        <svg width="12" height="12" viewBox="1320 241 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1327.5 246.5C1327.5 247.328 1326.83 248 1326 248C1325.17 248 1324.5 247.328 1324.5 246.5C1324.5 245.672 1325.17 245 1326 245C1326.83 245 1327.5 245.672 1327.5 246.5Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" stroke="#7F7F7F" />
            <path d="M1328.83 249.328L1326.71 251.45C1326.52 251.637 1326.27 251.743 1326 251.743C1325.74 251.743 1325.48 251.637 1325.29 251.45L1323.17 249.328C1322.61 248.769 1322.23 248.056 1322.08 247.28C1321.92 246.504 1322 245.7 1322.3 244.969C1322.61 244.238 1323.12 243.614 1323.78 243.174C1324.44 242.735 1325.21 242.5 1326 242.5C1326.79 242.5 1327.56 242.735 1328.22 243.174C1328.88 243.614 1329.39 244.238 1329.7 244.969C1330 245.7 1330.08 246.504 1329.92 247.28C1329.77 248.056 1329.39 248.769 1328.83 249.328V249.328Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" stroke="#7F7F7F" />
        </svg>
    );
}

export function LogOutIcon(props) {
    return (
        <svg width="12" height="12" viewBox="1322 306 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1330.77 317.987H1332.61C1332.97 317.987 1333.33 317.841 1333.58 317.582C1333.84 317.323 1333.99 316.972 1333.99 316.605V307.395C1333.99 307.028 1333.84 306.677 1333.58 306.418C1333.33 306.159 1332.97 306.013 1332.61 306.013H1330.77C1330.51 306.013 1330.3 306.219 1330.3 306.474C1330.3 306.728 1330.51 306.934 1330.77 306.934H1332.61C1332.73 306.934 1332.85 306.983 1332.93 307.069C1333.02 307.155 1333.07 307.273 1333.07 307.395V316.605C1333.07 316.727 1333.02 316.845 1332.93 316.931C1332.85 317.017 1332.73 317.066 1332.61 317.066H1330.77C1330.51 317.066 1330.3 317.272 1330.3 317.526C1330.3 317.781 1330.51 317.987 1330.77 317.987V317.987ZM1328.27 312.461L1327.22 313.517C1327.04 313.696 1327.04 313.988 1327.22 314.168C1327.4 314.347 1327.69 314.347 1327.87 314.168L1329.71 312.326C1329.89 312.146 1329.89 311.854 1329.71 311.674L1327.87 309.832C1327.69 309.653 1327.4 309.653 1327.22 309.832C1327.04 310.012 1327.04 310.304 1327.22 310.483L1328.27 311.539H1322.48C1322.22 311.539 1322.02 311.746 1322.02 312C1322.02 312.254 1322.22 312.461 1322.48 312.461H1328.27Z" fillRule="evenodd" clipRule="evenodd" fill="#264886" />
        </svg>
    );
}

export function ChatbotIcon(props) {
    return (
        <svg width="20" height="20" viewBox="1146 56.5 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1164.96 66.5003C1164.96 71.4479 1160.95 75.4587 1156 75.4587C1151.05 75.4587 1147.04 71.4479 1147.04 66.5003C1147.04 61.5528 1151.05 57.542 1156 57.542C1160.95 57.542 1164.96 61.5528 1164.96 66.5003Z" strokeLinecap="round" strokeLinejoin="round" stroke="#8EABE0" />
            <path d="M1162.53 66.5002C1162.53 70.1036 1159.6 73.0248 1156 73.0248C1152.4 73.0248 1149.48 70.1036 1149.48 66.5002C1149.48 62.8967 1152.4 59.9756 1156 59.9756C1159.6 59.9756 1162.53 62.8967 1162.53 66.5002Z" strokeLinecap="round" strokeLinejoin="round" stroke="#BFCFEB" />
            <path d="M1160.11 66.4998C1160.11 68.7676 1158.27 70.6061 1156 70.6061C1153.73 70.6061 1151.89 68.7676 1151.89 66.4998C1151.89 64.232 1153.73 62.3936 1156 62.3936C1158.27 62.3936 1160.11 64.232 1160.11 66.4998Z" strokeLinecap="round" strokeLinejoin="round" stroke="#D5E4FF" />
        </svg>
    );
}

export function ChatRefreshIcon(props) {
    return (
        <svg width="14" height="14" viewBox="1563 59 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1573.3 62.7041C1572.81 62.2108 1572.21 61.8335 1571.56 61.6003C1570.91 61.3671 1570.21 61.2838 1569.52 61.3566C1567.38 61.5724 1565.61 63.3108 1565.38 65.4516C1565.05 68.2808 1567.24 70.6666 1570 70.6666C1570.88 70.6666 1571.74 70.4167 1572.49 69.9458C1573.23 69.4749 1573.83 68.8025 1574.21 68.0066C1574.39 67.6158 1574.11 67.1666 1573.68 67.1666C1573.47 67.1666 1573.26 67.2833 1573.17 67.4758C1572.83 68.2044 1572.25 68.7941 1571.53 69.1457C1570.81 69.4974 1569.98 69.5895 1569.2 69.4066C1567.91 69.1208 1566.86 68.0649 1566.59 66.7699C1566.47 66.2579 1566.47 65.7265 1566.59 65.2151C1566.71 64.7037 1566.94 64.2253 1567.27 63.8153C1567.6 63.4053 1568.01 63.0742 1568.49 62.8466C1568.96 62.6189 1569.48 62.5004 1570 62.4999C1570.97 62.4999 1571.83 62.9024 1572.46 63.5383L1571.58 64.4191C1571.21 64.7866 1571.47 65.4166 1571.99 65.4166H1574.08C1574.41 65.4166 1574.67 65.1541 1574.67 64.8333V62.7391C1574.67 62.2199 1574.04 61.9574 1573.67 62.3249L1573.3 62.7041Z" fill="#09285F" />
        </svg>
    );
}

export function ChatMinusIcon(props) {
    return (
        <svg width="14" height="14" viewBox="1593 59 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1595.92 66H1604.08" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke="#09285F" />
        </svg>
    );
}

export function BatchUploadIcon(props) {
    return (
        <svg width="20" height="20" viewBox="1349 197 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1352.33 210.337V211.167C1352.33 211.83 1352.6 212.466 1353.06 212.934C1353.53 213.403 1354.17 213.667 1354.83 213.667H1363.17C1363.83 213.667 1364.46 213.403 1364.93 212.934C1365.4 212.466 1365.67 211.83 1365.67 211.167V210.333M1359 209.917V200.75M1356.08 203.667L1359 200.75L1361.92 203.667" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

export function TemplateDocumentIcon(props) {
    return (
        <svg width="20" height="20" viewBox="1315 197 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1321.67 199.292H1328.33C1329.94 199.292 1331.25 200.598 1331.25 202.208V211.792C1331.25 213.403 1329.94 214.708 1328.33 214.708H1321.67C1320.06 214.708 1318.75 213.403 1318.75 211.792V202.208C1318.75 200.598 1320.06 199.292 1321.67 199.292Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1322.08 202.629H1327.92M1322.08 205.962H1327.92M1322.08 209.296H1325" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

export function BatchArchiveToolIcon(props) {
    return (
        <svg width="20" height="20" viewBox="1281 197 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1285.17 200.333H1296.83C1297.75 200.333 1298.5 201.079 1298.5 202C1298.5 202.92 1297.75 203.667 1296.83 203.667H1285.17C1284.25 203.667 1283.5 202.92 1283.5 202C1283.5 201.079 1284.25 200.333 1285.17 200.333Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1285.17 203.667V212C1285.17 212.442 1285.34 212.866 1285.66 213.178C1285.97 213.491 1286.39 213.667 1286.83 213.667H1295.17C1295.61 213.667 1296.03 213.491 1296.35 213.178C1296.66 212.866 1296.83 212.442 1296.83 212V203.667" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1289.33 207H1292.67" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

export function FileScanIcon(props) {
    return (
        <svg width="18" height="18" viewBox="1366 306 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1380 313.5V311.25L1376.25 307.5H1369.5C1369.1 307.5 1368.72 307.658 1368.44 307.939C1368.16 308.221 1368 308.602 1368 309V321C1368 321.398 1368.16 321.779 1368.44 322.061C1368.72 322.342 1369.1 322.5 1369.5 322.5H1372.5" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1375.5 307.5V310.5C1375.5 310.898 1375.66 311.279 1375.94 311.561C1376.22 311.842 1376.6 312 1377 312H1380M1377 316.5C1376.6 316.5 1376.22 316.658 1375.94 316.939C1375.66 317.221 1375.5 317.602 1375.5 318M1380 316.5C1380.4 316.5 1380.78 316.658 1381.06 316.939C1381.34 317.221 1381.5 317.602 1381.5 318M1380 322.5C1380.4 322.5 1380.78 322.342 1381.06 322.061C1381.34 321.779 1381.5 321.398 1381.5 321M1377 322.5C1376.6 322.5 1376.22 322.342 1375.94 322.061C1375.66 321.779 1375.5 321.398 1375.5 321" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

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

export function RowArchiveIcon(props) {
    return (
        <svg width="18" height="18" viewBox="1378.5 570 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1381.25 573H1391.75C1392.58 573 1393.25 573.672 1393.25 574.5C1393.25 575.328 1392.58 576 1391.75 576H1381.25C1380.42 576 1379.75 575.328 1379.75 574.5C1379.75 573.672 1380.42 573 1381.25 573Z" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1381.25 576V583.5C1381.25 583.898 1381.41 584.279 1381.69 584.561C1381.97 584.842 1382.35 585 1382.75 585H1390.25C1390.65 585 1391.03 584.842 1391.31 584.561C1391.59 584.279 1391.75 583.898 1391.75 583.5V576" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1385 579H1388" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

export function UploadDoneIcon(props) {
    return (
        <svg width="80" height="80" viewBox="801 257.74 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M841 264.209C822.36 264.209 807.25 279.222 807.25 297.74C807.25 316.259 822.36 331.271 841 331.271C859.64 331.271 874.75 316.259 874.75 297.74C874.75 279.222 859.64 264.209 841 264.209Z" fillRule="evenodd" clipRule="evenodd" fill="#1A7D71" />
            <path d="M835.56 309.13L833.43 307.013L854.078 286.425C854.784 285.723 855.928 285.723 856.634 286.425L857.487 287.272C858.193 287.973 858.193 289.11 857.487 289.812L838.117 309.13C837.411 309.832 836.267 309.832 835.56 309.13Z" fillRule="evenodd" clipRule="evenodd" fill="white" />
            <path d="M840.245 307.013L838.114 309.13C837.408 309.832 836.263 309.832 835.557 309.13L827.073 300.701C826.366 299.999 826.366 298.862 827.073 298.16L827.925 297.314C828.631 296.612 829.776 296.612 830.482 297.314L840.245 307.013Z" fillRule="evenodd" clipRule="evenodd" fill="white" />
        </svg>
    );
}

export function UploadErrorIcon(props) {
    return (
        <svg width="80" height="80" viewBox="801 258 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M841 264.25C822.36 264.25 807.25 279.36 807.25 298C807.25 316.64 822.36 331.75 841 331.75C859.64 331.75 874.75 316.64 874.75 298C874.75 279.36 859.64 264.25 841 264.25Z" fillRule="evenodd" clipRule="evenodd" fill="#E53935" />
            <path d="M842.377 307.643H841.171C840.173 307.643 839.363 306.833 839.363 305.835V282.933C839.363 281.934 840.173 281.125 841.171 281.125H842.377C843.375 281.125 844.185 281.934 844.185 282.933V305.835C844.185 306.833 843.375 307.643 842.377 307.643Z" fillRule="evenodd" clipRule="evenodd" fill="white" />
            <path d="M842.377 315.054H841.171C840.173 315.054 839.363 314.244 839.363 313.246V312.04C839.363 311.042 840.173 310.232 841.171 310.232H842.377C843.375 310.232 844.185 311.042 844.185 312.04V313.246C844.185 314.244 843.375 315.054 842.377 315.054Z" fillRule="evenodd" clipRule="evenodd" fill="white" />
        </svg>
    );
}

export function StepDoneIcon(props) {
    return (
        <svg width="12" height="12" viewBox="667 150 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <circle cx="673" cy="156" r="6" fill="#264886" />
            <path d="M670.375 156.375L672.125 158.125L675.625 154.375" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
        </svg>
    );
}

export function PreviewPrintIcon(props) {
    return (
        <svg width="28" height="28" viewBox="667 21 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M686.186 42H689.168C689.477 42 689.774 41.877 689.993 41.6583C690.212 41.4395 690.335 41.1427 690.335 40.8333V35C690.335 34.6905 690.212 34.3938 689.993 34.175C689.774 33.9562 689.477 33.8333 689.168 33.8333H672.835C672.525 33.8333 672.228 33.9562 672.01 34.175C671.791 34.3938 671.668 34.6905 671.668 35V40.8333C671.668 41.1427 671.791 41.4395 672.01 41.6583C672.228 41.877 672.525 42 672.835 42H675.817M686.835 33.8333V26.8333C686.835 26.5239 686.712 26.2271 686.493 26.0083C686.274 25.7895 685.977 25.6666 685.668 25.6666H676.335C676.025 25.6666 675.728 25.7895 675.51 26.0083C675.291 26.2271 675.168 26.5239 675.168 26.8333V33.8333H686.835ZM675.168 38.5H686.835V43.1666C686.835 43.476 686.712 43.7728 686.493 43.9916C686.274 44.2104 685.977 44.3333 685.668 44.3333H676.335C676.025 44.3333 675.728 44.2104 675.51 43.9916C675.291 43.7728 675.168 43.476 675.168 43.1666V38.5Z" strokeWidth="1.3" strokeLinejoin="round" stroke="white" />
        </svg>
    );
}

export function PreviewDownloadIcon(props) {
    return (
        <svg width="20" height="20" viewBox="715 25 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M715.023 39.6053V42.6754C715.023 43.2864 715.266 43.872 715.698 44.3034C716.13 44.7355 716.715 44.9781 717.326 44.9781H732.677C733.288 44.9781 733.873 44.7355 734.305 44.3034C734.737 43.872 734.98 43.2864 734.98 42.6754V39.6053C734.98 39.1816 734.636 38.8377 734.212 38.8377C733.788 38.8377 733.444 39.1816 733.444 39.6053V42.6754C733.444 42.8788 733.364 43.0746 733.22 43.218C733.076 43.3624 732.88 43.443 732.677 43.443H717.326C717.123 43.443 716.927 43.3624 716.783 43.218C716.639 43.0746 716.559 42.8788 716.559 42.6754V39.6053C716.559 39.1816 716.215 38.8377 715.791 38.8377C715.367 38.8377 715.023 39.1816 715.023 39.6053H715.023ZM724.234 35.4497L722.474 33.6899C722.175 33.3904 721.688 33.3904 721.389 33.6899C721.089 33.9892 721.089 34.4757 721.389 34.775L724.459 37.8452C724.758 38.1454 725.245 38.1454 725.544 37.8452L728.614 34.775C728.914 34.4757 728.914 33.9892 728.614 33.6899C728.315 33.3904 727.828 33.3904 727.529 33.6899L725.769 35.4497V25.7896C725.769 25.3659 725.425 25.0221 725.002 25.0221C724.578 25.0221 724.234 25.3659 724.234 25.7896V35.4497Z" fillRule="evenodd" clipRule="evenodd" fill="white" />
        </svg>
    );
}

export function PreviewDeleteIcon(props) {
    return (
        <svg width="18.2" height="20" viewBox="754.9 25 18.2 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M771.121 31.1628V42.5036C771.121 43.1868 770.833 43.8069 770.37 44.2558C769.907 44.7055 769.268 44.9846 768.565 44.9846H759.619C758.915 44.9846 758.276 44.7055 757.813 44.2558C757.35 43.8062 757.062 43.186 757.062 42.5036V31.1628H757.02C756.469 31.1628 755.969 30.9442 755.607 30.5927C755.245 30.2412 755.02 29.7557 755.02 29.2214C755.02 28.6872 755.245 28.2011 755.607 27.8497C755.969 27.4983 756.47 27.2803 757.02 27.2803H761.262C761.372 26.7213 761.656 26.2223 762.053 25.835C762.575 25.3285 763.296 25.0154 764.092 25.0154C764.888 25.0154 765.608 25.3286 766.13 25.835C766.528 26.2216 766.811 26.7213 766.922 27.2803H771.164C771.714 27.2803 772.214 27.4983 772.576 27.8497C772.938 28.2011 773.164 28.6872 773.164 29.2209C773.164 29.7559 772.939 30.2413 772.576 30.5927C772.214 30.9441 771.714 31.1628 771.164 31.1628H771.121ZM762.394 27.2797H765.789C765.702 27.016 765.55 26.7801 765.354 26.5885C765.031 26.2753 764.585 26.0814 764.092 26.0814C763.6 26.0814 763.154 26.2753 762.831 26.5885C762.634 26.7799 762.483 27.0159 762.395 27.2797H762.394ZM766.56 34.8885C766.56 34.5939 766.806 34.3549 767.109 34.3549C767.413 34.3549 767.659 34.5938 767.659 34.8885V40.9856C767.659 41.2803 767.412 41.5193 767.109 41.5193C766.806 41.5193 766.56 41.2803 766.56 40.9856V34.8885ZM763.543 33.8701C763.543 33.5754 763.789 33.3364 764.092 33.3364C764.396 33.3364 764.641 33.5753 764.641 33.8701V42.0039C764.641 42.2986 764.395 42.5375 764.092 42.5375C763.788 42.5375 763.543 42.2986 763.543 42.0039V33.8701ZM760.525 34.8885C760.525 34.5939 760.771 34.3549 761.074 34.3549C761.378 34.3549 761.624 34.5938 761.624 34.8885V40.9856C761.624 41.2803 761.378 41.5193 761.074 41.5193C760.771 41.5193 760.525 41.2803 760.525 40.9856V34.8885ZM758.161 31.1628V42.5036C758.161 42.8921 758.326 43.2454 758.59 43.5023C758.854 43.7586 759.218 43.9179 759.619 43.9179H768.565C768.965 43.9179 769.329 43.7585 769.594 43.5023C769.858 43.2459 770.022 42.8921 770.022 42.5036V31.1628H758.161H758.161ZM771.164 28.3469H757.019C756.772 28.3469 756.547 28.4451 756.384 28.6043C756.22 28.763 756.118 28.9818 756.118 29.2214C756.118 29.4617 756.22 29.6804 756.384 29.8391C756.547 29.9978 756.772 30.0966 757.019 30.0966H771.164C771.412 30.0966 771.637 29.9978 771.8 29.8391C771.963 29.6804 772.065 29.4617 772.065 29.222C772.065 28.9818 771.963 28.7631 771.8 28.6043C771.636 28.4457 771.411 28.3469 771.164 28.3469H771.164Z" fill="white" />
        </svg>
    );
}

export function PreviewCloseIcon(props) {
    return (
        <svg width="30" height="30" viewBox="1390 19 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1409 30L1401.22 37.7782" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
            <path d="M1401 30L1408.78 37.7782" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
        </svg>
    );
}

export function ZoomInIcon(props) {
    return (
        <svg width="40" height="40" viewBox="1370 813 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1390 825V841" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
            <path d="M1382 833H1398" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

export function ZoomOutIcon(props) {
    return (
        <svg width="40" height="40" viewBox="1370 863 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1383 883H1398" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

export function DatabaseImportIcon(props) {
    return (
        <svg width="20" height="20" viewBox="1315 141 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1331.67 145.166C1331.67 146.547 1328.68 147.666 1325 147.666C1321.32 147.666 1318.33 146.547 1318.33 145.166C1318.33 143.785 1321.32 142.666 1325 142.666C1328.68 142.666 1331.67 143.785 1331.67 145.166Z" strokeWidth="1.2" stroke="#161419" />
            <path d="M1320.83 150.035C1321.33 150.185 1321.89 150.31 1322.5 150.402M1325 153.5C1321.32 153.5 1318.33 152.381 1318.33 151M1320.83 155.868C1321.33 156.018 1321.89 156.143 1322.5 156.235" strokeWidth="1.2" strokeLinecap="round" stroke="#161419" />
            <path d="M1325 159.333C1321.32 159.333 1318.33 158.214 1318.33 156.833V145.166M1331.67 145.166V150.999M1331.67 157.105L1330.69 158.344C1330.17 159.003 1329.91 159.333 1329.58 159.333C1329.26 159.333 1329 159.003 1328.48 158.344L1327.5 157.105M1329.58 159.26V152.666" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

export function CaseApproveIcon(props) {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M11.4375 18.9375L15.8125 23.3125L24.5625 13.9375" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function CaseReworkIcon(props) {
    return (
        <svg width="36" height="34" viewBox="0 0 36 34" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <rect x="9.25" y="8" width="17.5" height="17.5" rx="8" fill="#161419" />
            <path d="M25.5 20.4906C25.4991 20.2095 25.4666 19.9294 25.4031 19.6556L26.75 19.1388L26.3019 17.9719L24.9231 18.5013C24.6414 18.0506 24.2671 17.665 23.825 17.37L24.4313 16.0081L23.2894 15.5L22.6825 16.8625C22.3837 16.7856 22.0725 16.7406 21.75 16.7406C21.4275 16.7406 21.1163 16.7856 20.8175 16.8625L20.2113 15.5L19.0687 16.0087L19.675 17.3694C19.2329 17.6644 18.8586 18.05 18.5769 18.5006L17.1981 17.9719L16.75 19.1388L18.0969 19.6556C18.0334 19.9294 18.0009 20.2095 18 20.4906C18 20.7656 18.0312 21.0325 18.0875 21.2906L16.75 21.8863L17.2581 23.0281L18.5581 22.4494C18.833 22.8983 19.1992 23.2844 19.6331 23.5825L19.0687 25.0519L20.2356 25.5L20.7706 24.1063C21.0831 24.1912 21.4106 24.2406 21.75 24.2406C22.0894 24.2406 22.4162 24.1906 22.7294 24.1063L23.2644 25.5L24.4313 25.0519L23.8669 23.5831C24.3008 23.2849 24.6671 22.8986 24.9419 22.4494L26.2419 23.0281L26.75 21.8863L25.4125 21.2906C25.4688 21.0325 25.5 20.7656 25.5 20.4906ZM21.75 22.9906C20.3713 22.9906 19.25 21.8688 19.25 20.4906C19.25 19.1125 20.3713 17.9906 21.75 17.9906C23.1287 17.9906 24.25 19.1119 24.25 20.4906C24.25 21.8694 23.1287 22.9906 21.75 22.9906ZM16.4194 16.0531L17.3438 16.9775L18.2275 16.0938L17.3031 15.1694C17.6308 14.71 17.8499 14.1821 17.9438 13.6256H19.25V12.375H17.9438C17.8501 11.8181 17.631 11.2898 17.3031 10.83L18.2275 9.90562L17.3438 9.02188L16.4194 9.94625C15.9597 9.61866 15.4316 9.39982 14.875 9.30625V8H13.625V9.30625C13.0683 9.40001 12.5402 9.61907 12.0806 9.94687L11.1563 9.0225L10.2725 9.90625L11.1969 10.8313C10.8692 11.2907 10.6501 11.8185 10.5563 12.375H9.25V13.625H10.5563C10.65 14.1817 10.8691 14.7098 11.1969 15.1694L10.2725 16.0938L11.1563 16.9775L12.0806 16.0531C12.5402 16.3809 13.0683 16.6 13.625 16.6938V18H14.875V16.6938C15.4317 16.6 15.9598 16.3809 16.4194 16.0531ZM11.75 13C11.75 11.6212 12.8712 10.5 14.25 10.5C15.6287 10.5 16.75 11.6212 16.75 13C16.75 14.3787 15.6287 15.5 14.25 15.5C12.8712 15.5 11.75 14.3787 11.75 13Z" fill="white" />
        </svg>
    );
}

export function CaseReassignIcon(props) {
    return (
        <svg width="36" height="37" viewBox="0 0 36 37" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M26.75 21V16H21.75V17.875H18.625V12.875C18.625 12.5435 18.4933 12.2255 18.2589 11.9911C18.0245 11.7567 17.7065 11.625 17.375 11.625H14.25V9.75H9.25V14.75H14.25V12.875H17.375V24.125C17.375 24.4565 17.5067 24.7745 17.7411 25.0089C17.9755 25.2433 18.2935 25.375 18.625 25.375H21.75V27.25H26.75V22.25H21.75V24.125H18.625V19.125H21.75V21H26.75ZM13 13.5H10.5V11H13V13.5ZM23 23.5H25.5V26H23V23.5ZM23 17.25H25.5V19.75H23V17.25Z" fill="white" />
        </svg>
    );
}

export function CaseReopenIcon(props) {
    return (
        <svg width="36" height="37" viewBox="0 0 36 37" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M11.235 23.5359L14.6025 18.85C14.9113 18.4205 15.3179 18.0706 15.7887 17.8294C16.2595 17.5881 16.781 17.4624 17.31 17.4625H24.6033M11.235 23.5359C11.5209 23.87 11.8758 24.1381 12.2753 24.3218C12.6748 24.5056 13.1094 24.6005 13.5492 24.6H20.5017C21.0704 24.6001 21.6297 24.4547 22.1264 24.1775C22.6231 23.9004 23.0406 23.5008 23.3392 23.0167L25.7708 19.0717C25.8651 18.9086 25.9147 18.7236 25.9148 18.5352C25.9148 18.3469 25.8652 18.1618 25.771 17.9987C25.6769 17.8356 25.5414 17.7002 25.3782 17.606C25.2151 17.5119 25.03 17.4624 24.8417 17.4625H24.6033M11.235 23.5359C10.7602 22.9835 10.4994 22.2792 10.5 21.5509V14.6867C10.5 14.0802 10.7409 13.4986 11.1698 13.0698C11.5986 12.6409 12.1802 12.4 12.7867 12.4H14.9975C15.5033 12.4 15.9883 12.6 16.3458 12.9584L17.105 13.7167C17.2465 13.8585 17.4146 13.9709 17.5996 14.0477C17.7847 14.1245 17.983 14.1641 18.1833 14.1642L21.5533 14.1634C22.3622 14.1634 23.138 14.4847 23.71 15.0567C24.282 15.6287 24.6033 16.4044 24.6033 17.2134V17.4625" stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
    );
}

export function CaseReviewIcon(props) {
    return (
        <svg width="36" height="37" viewBox="0 0 36 37" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M15 16C15 15.8674 15.0527 15.7402 15.1464 15.6464C15.2402 15.5527 15.3674 15.5 15.5 15.5H20.5C20.6326 15.5 20.7598 15.5527 20.8536 15.6464C20.9473 15.7402 21 15.8674 21 16C21 16.1326 20.9473 16.2598 20.8536 16.3536C20.7598 16.4473 20.6326 16.5 20.5 16.5H15.5C15.3674 16.5 15.2402 16.4473 15.1464 16.3536C15.0527 16.2598 15 16.1326 15 16ZM15.5 18.5C15.3674 18.5 15.2402 18.5527 15.1464 18.6464C15.0527 18.7402 15 18.8674 15 19C15 19.1326 15.0527 19.2598 15.1464 19.3536C15.2402 19.4473 15.3674 19.5 15.5 19.5H20.5C20.6326 19.5 20.7598 19.4473 20.8536 19.3536C20.9473 19.2598 21 19.1326 21 19C21 18.8674 20.9473 18.7402 20.8536 18.6464C20.7598 18.5527 20.6326 18.5 20.5 18.5H15.5ZM15 22C15 21.8674 15.0527 21.7402 15.1464 21.6464C15.2402 21.5527 15.3674 21.5 15.5 21.5H17.5C17.6326 21.5 17.7598 21.5527 17.8536 21.6464C17.9473 21.7402 18 21.8674 18 22C18 22.1326 17.9473 22.2598 17.8536 22.3536C17.7598 22.4473 17.6326 22.5 17.5 22.5H15.5C15.3674 22.5 15.2402 22.4473 15.1464 22.3536C15.0527 22.2598 15 22.1326 15 22ZM14 11C14 10.8674 14.0527 10.7402 14.1464 10.6464C14.2402 10.5527 14.3674 10.5 14.5 10.5C14.6326 10.5 14.7598 10.5527 14.8536 10.6464C14.9473 10.7402 15 10.8674 15 11V11.5H17.5V11C17.5 10.8674 17.5527 10.7402 17.6464 10.6464C17.7402 10.5527 17.8674 10.5 18 10.5C18.1326 10.5 18.2598 10.5527 18.3536 10.6464C18.4473 10.7402 18.5 10.8674 18.5 11V11.5H21V11C21 10.8674 21.0527 10.7402 21.1464 10.6464C21.2402 10.5527 21.3674 10.5 21.5 10.5C21.6326 10.5 21.7598 10.5527 21.8536 10.6464C21.9473 10.7402 22 10.8674 22 11V11.5H22.5C22.8978 11.5 23.2794 11.658 23.5607 11.9393C23.842 12.2206 24 12.6022 24 13V17.732C23.674 17.872 23.368 18.074 23.102 18.341L23 18.443V13C23 12.8674 22.9473 12.7402 22.8536 12.6464C22.7598 12.5527 22.6326 12.5 22.5 12.5H13.5C13.3674 12.5 13.2402 12.5527 13.1464 12.6464C13.0527 12.7402 13 12.8674 13 13V25C13 25.1326 13.0527 25.2598 13.1464 25.3536C13.2402 25.4473 13.3674 25.5 13.5 25.5H17.22L17.057 26.153C17.0277 26.2703 17.0097 26.386 17.003 26.5H13.5C13.1022 26.5 12.7206 26.342 12.4393 26.0607C12.158 25.7794 12 25.3978 12 25V13C12 12.6022 12.158 12.2206 12.4393 11.9393C12.7206 11.658 13.1022 11.5 13.5 11.5H14V11ZM23.81 19.048L18.98 23.878C18.6986 24.1595 18.4989 24.512 18.402 24.898L18.027 26.396C17.99 26.545 17.9922 26.701 18.0333 26.8489C18.0745 26.9968 18.1532 27.1315 18.2618 27.24C18.3703 27.3485 18.5052 27.4271 18.6531 27.4681C18.801 27.5091 18.957 27.5111 19.106 27.474L20.604 27.1C20.99 27.0031 21.3425 26.8034 21.624 26.522L26.454 21.692C26.8001 21.3403 26.9932 20.8661 26.9912 20.3726C26.9892 19.8792 26.7923 19.4066 26.4433 19.0577C26.0943 18.7088 25.6216 18.5121 25.1281 18.5103C24.6347 18.5084 24.1605 18.7017 23.809 19.048" fill="white" />
        </svg>
    );
}

export function CaseNewChatIcon(props) {
    return (
        <svg width="36" height="37" viewBox="0 0 36 37" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M18 20.1666V17.6666M18 17.6666V15.1666M18 17.6666H15.5M18 17.6666H20.5M13.9367 24.0841L12.6667 25.1008C11.9725 25.655 11.6258 25.9325 11.3342 25.9333C11.2088 25.9334 11.085 25.9052 10.972 25.8508C10.859 25.7964 10.7598 25.7172 10.6817 25.6191C10.5 25.3916 10.5 24.9475 10.5 24.0591V14.5008C10.5 13.5675 10.5 13.1 10.6817 12.7425C10.8417 12.4291 11.0958 12.175 11.41 12.015C11.7667 11.8333 12.2333 11.8333 13.1667 11.8333H22.8333C23.7667 11.8333 24.2333 11.8333 24.59 12.015C24.9036 12.1748 25.1585 12.4297 25.3183 12.7433C25.5 13.0991 25.5 13.5658 25.5 14.4975V20.8366C25.5 21.7675 25.5 22.2333 25.3183 22.59C25.1585 22.9036 24.9036 23.1585 24.59 23.3183C24.2342 23.5 23.7683 23.5 22.8367 23.5H15.6025C15.2558 23.5 15.0817 23.5 14.9158 23.5333C14.7689 23.5638 14.6268 23.614 14.4933 23.6825C14.3433 23.7591 14.2083 23.8666 13.9392 24.0825L13.9367 24.0841Z" stroke="#161419" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function CaseMoreIcon(props) {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M25.5 24.25C25.5 23.9185 25.3683 23.6005 25.1339 23.3661C24.8995 23.1317 24.5815 23 24.25 23C23.9185 23 23.6005 23.1317 23.3661 23.3661C23.1317 23.6005 23 23.9185 23 24.25C23 24.5815 23.1317 24.8995 23.3661 25.1339C23.6005 25.3683 23.9185 25.5 24.25 25.5C24.5815 25.5 24.8995 25.3683 25.1339 25.1339C25.3683 24.8995 25.5 24.5815 25.5 24.25ZM19.25 24.25C19.25 23.9185 19.1183 23.6005 18.8839 23.3661C18.6495 23.1317 18.3315 23 18 23C17.6685 23 17.3505 23.1317 17.1161 23.3661C16.8817 23.6005 16.75 23.9185 16.75 24.25C16.75 24.5815 16.8817 24.8995 17.1161 25.1339C17.3505 25.3683 17.6685 25.5 18 25.5C18.3315 25.5 18.6495 25.3683 18.8839 25.1339C19.1183 24.8995 19.25 24.5815 19.25 24.25ZM13 24.25C13 23.9185 12.8683 23.6005 12.6339 23.3661C12.3995 23.1317 12.0815 23 11.75 23C11.4185 23 11.1005 23.1317 10.8661 23.3661C10.6317 23.6005 10.5 23.9185 10.5 24.25C10.5 24.5815 10.6317 24.8995 10.8661 25.1339C11.1005 25.3683 11.4185 25.5 11.75 25.5C12.0815 25.5 12.3995 25.3683 12.6339 25.1339C12.8683 24.8995 13 24.5815 13 24.25ZM25.5 18C25.5 17.6685 25.3683 17.3505 25.1339 17.1161C24.8995 16.8817 24.5815 16.75 24.25 16.75C23.9185 16.75 23.6005 16.8817 23.3661 17.1161C23.1317 17.3505 23 17.6685 23 18C23 18.3315 23.1317 18.6495 23.3661 18.8839C23.6005 19.1183 23.9185 19.25 24.25 19.25C24.5815 19.25 24.8995 19.1183 25.1339 18.8839C25.3683 18.6495 25.5 18.3315 25.5 18ZM25.5 11.75C25.5 11.4185 25.3683 11.1005 25.1339 10.8661C24.8995 10.6317 24.5815 10.5 24.25 10.5C23.9185 10.5 23.6005 10.6317 23.3661 10.8661C23.1317 11.1005 23 11.4185 23 11.75C23 12.0815 23.1317 12.3995 23.3661 12.6339C23.6005 12.8683 23.9185 13 24.25 13C24.5815 13 24.8995 12.8683 25.1339 12.6339C25.3683 12.3995 25.5 12.0815 25.5 11.75ZM19.25 18C19.25 17.6685 19.1183 17.3505 18.8839 17.1161C18.6495 16.8817 18.3315 16.75 18 16.75C17.6685 16.75 17.3505 16.8817 17.1161 17.1161C16.8817 17.3505 16.75 17.6685 16.75 18C16.75 18.3315 16.8817 18.6495 17.1161 18.8839C17.3505 19.1183 17.6685 19.25 18 19.25C18.3315 19.25 18.6495 19.1183 18.8839 18.8839C19.1183 18.6495 19.25 18.3315 19.25 18ZM19.25 11.75C19.25 11.4185 19.1183 11.1005 18.8839 10.8661C18.6495 10.6317 18.3315 10.5 18 10.5C17.6685 10.5 17.3505 10.6317 17.1161 10.8661C16.8817 11.1005 16.75 11.4185 16.75 11.75C16.75 12.0815 16.8817 12.3995 17.1161 12.6339C17.3505 12.8683 17.6685 13 18 13C18.3315 13 18.6495 12.8683 18.8839 12.6339C19.1183 12.3995 19.25 12.0815 19.25 11.75ZM13 18C13 17.6685 12.8683 17.3505 12.6339 17.1161C12.3995 16.8817 12.0815 16.75 11.75 16.75C11.4185 16.75 11.1005 16.8817 10.8661 17.1161C10.6317 17.3505 10.5 17.6685 10.5 18C10.5 18.3315 10.6317 18.6495 10.8661 18.8839C11.1005 19.1183 11.4185 19.25 11.75 19.25C12.0815 19.25 12.3995 19.1183 12.6339 18.8839C12.8683 18.6495 13 18.3315 13 18ZM13 11.75C13 11.4185 12.8683 11.1005 12.6339 10.8661C12.3995 10.6317 12.0815 10.5 11.75 10.5C11.4185 10.5 11.1005 10.6317 10.8661 10.8661C10.6317 11.1005 10.5 11.4185 10.5 11.75C10.5 12.0815 10.6317 12.3995 10.8661 12.6339C11.1005 12.8683 11.4185 13 11.75 13C12.0815 13 12.3995 12.8683 12.6339 12.6339C12.8683 12.3995 13 12.0815 13 11.75Z" stroke="#161419" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function CaseNoteIcon(props) {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M25.5 17.1667V16.3334C25.5 13.1909 25.5 11.6192 24.4667 10.6434C23.4325 9.66669 21.7683 9.66669 18.4417 9.66669H17.5583C14.2325 9.66669 12.5683 9.66669 11.5333 10.6434C10.5 11.6192 10.5 13.1909 10.5 16.3334V19.6667C10.5 22.8092 10.5 24.3809 11.5333 25.3567C12.5675 26.3334 14.2317 26.3334 17.5583 26.3334H18M14.6667 13.8334H21.3333M14.6667 18H18.8333" stroke="#161419" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M25.5 25.2059V22.1667C25.5 20.975 24.3808 19.6667 23 19.6667C21.6192 19.6667 20.5 20.975 20.5 22.1667V25.0834C20.5 25.7334 21.1108 26.3334 21.8633 26.3334C22.6167 26.3334 23.2275 25.7334 23.2275 25.0834V22.8042" stroke="#161419" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function CaseActivityIcon(props) {
    return (
        <svg width="36" height="36" viewBox="1383.8 521.5 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M1410.14 539.5H1408.07C1407.7 539.499 1407.35 539.618 1407.06 539.837C1406.77 540.057 1406.56 540.366 1406.46 540.717L1404.5 547.683C1404.49 547.727 1404.46 547.765 1404.43 547.792C1404.39 547.819 1404.35 547.833 1404.3 547.833C1404.26 547.833 1404.21 547.819 1404.18 547.792C1404.14 547.765 1404.11 547.727 1404.1 547.683L1399.5 531.317C1399.49 531.273 1399.46 531.235 1399.43 531.208C1399.39 531.181 1399.35 531.167 1399.3 531.167C1399.26 531.167 1399.21 531.181 1399.18 531.208C1399.14 531.235 1399.11 531.273 1399.1 531.317L1397.14 538.283C1397.05 538.633 1396.84 538.94 1396.55 539.16C1396.26 539.38 1395.91 539.499 1395.54 539.5H1393.47" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#161419" />
        </svg>
    );
}

export function CaseExportIcon(props) {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M14.6663 16.3333L12.9997 16.3333C12.5576 16.3333 12.1337 16.5089 11.8212 16.8215C11.5086 17.134 11.333 17.558 11.333 18L11.333 23.8333C11.333 24.2754 11.5086 24.6993 11.8212 25.0118C12.1337 25.3244 12.5576 25.5 12.9997 25.5L22.9997 25.5C23.4417 25.5 23.8656 25.3244 24.1782 25.0118C24.4907 24.6993 24.6663 24.2754 24.6663 23.8333L24.6663 18C24.6663 17.558 24.4907 17.134 24.1782 16.8215C23.8656 16.5089 23.4417 16.3333 22.9997 16.3333L21.333 16.3333" stroke="#161419" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18 22.1667L18 10.5M18 10.5L15.5 13M18 10.5L20.5 13" stroke="#161419" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function CaseExposureIcon(props) {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M14 10C13.4696 10 12.9609 10.2107 12.5858 10.5858C12.2107 10.9609 12 11.4696 12 12V17.207C12.3269 17.1146 12.6617 17.0527 13 17.022V12C13 11.7348 13.1054 11.4804 13.2929 11.2929C13.4804 11.1054 13.7348 11 14 11H18V14.5C18 14.8978 18.158 15.2794 18.4393 15.5607C18.7206 15.842 19.1022 16 19.5 16H23V24C23 24.2652 22.8946 24.5196 22.7071 24.7071C22.5196 24.8946 22.2652 25 22 25H18.4C18.218 25.3562 17.9977 25.6916 17.743 26H22C22.5304 26 23.0391 25.7893 23.4142 25.4142C23.7893 25.0391 24 24.5304 24 24V15.414C23.9997 15.0163 23.8414 14.635 23.56 14.354L19.646 10.439C19.3648 10.158 18.9835 10.0001 18.586 10H14ZM22.793 15H19.5C19.3674 15 19.2402 14.9473 19.1464 14.8536C19.0527 14.7598 19 14.6326 19 14.5V11.207L22.793 15ZM18 22.5C18 23.6935 17.5259 24.8381 16.682 25.682C15.8381 26.5259 14.6935 27 13.5 27C12.3065 27 11.1619 26.5259 10.318 25.682C9.47411 24.8381 9 23.6935 9 22.5C9 21.3065 9.47411 20.1619 10.318 19.318C11.1619 18.4741 12.3065 18 13.5 18C14.6935 18 15.8381 18.4741 16.682 19.318C17.5259 20.1619 18 21.3065 18 22.5ZM13.5 20C13.3674 20 13.2402 20.0527 13.1464 20.1464C13.0527 20.2402 13 20.3674 13 20.5V22.5C13 22.6326 13.0527 22.7598 13.1464 22.8536C13.2402 22.9473 13.3674 23 13.5 23C13.6326 23 13.7598 22.9473 13.8536 22.8536C13.9473 22.7598 14 22.6326 14 22.5V20.5C14 20.3674 13.9473 20.2402 13.8536 20.1464C13.7598 20.0527 13.6326 20 13.5 20ZM13.5 25.125C13.6658 25.125 13.8247 25.0592 13.9419 24.9419C14.0592 24.8247 14.125 24.6658 14.125 24.5C14.125 24.3342 14.0592 24.1753 13.9419 24.0581C13.8247 23.9408 13.6658 23.875 13.5 23.875C13.3342 23.875 13.1753 23.9408 13.0581 24.0581C12.9408 24.1753 12.875 24.3342 12.875 24.5C12.875 24.6658 12.9408 24.8247 13.0581 24.9419C13.1753 25.0592 13.3342 25.125 13.5 25.125Z" fill="#09285F" />
        </svg>
    );
}

export function ExposureIcon(props) {
    return (
        <svg width="19" height="21" viewBox="0 0 19 21" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M6.19922 0.400391C5.5627 0.400391 4.95225 0.653247 4.50216 1.10333C4.05208 1.55342 3.79922 2.16387 3.79922 2.80039V9.04879C4.1915 8.93789 4.59322 8.86357 4.99922 8.82679V2.80039C4.99922 2.48213 5.12565 2.17691 5.35069 1.95186C5.57573 1.72682 5.88096 1.60039 6.19922 1.60039H10.9992V5.80039C10.9992 6.27778 11.1889 6.73562 11.5264 7.07318C11.864 7.41075 12.3218 7.60039 12.7992 7.60039H16.9992V17.2004C16.9992 17.5187 16.8728 17.8239 16.6477 18.0489C16.4227 18.274 16.1175 18.4004 15.7992 18.4004H11.4792C11.2608 18.8279 10.9965 19.2303 10.6908 19.6004H15.7992C16.4357 19.6004 17.0462 19.3475 17.4963 18.8974C17.9464 18.4474 18.1992 17.8369 18.1992 17.2004V6.89719C18.1988 6.41996 18.0089 5.96243 17.6712 5.62519L12.9744 0.92719C12.637 0.589969 12.1795 0.400492 11.7024 0.400391H6.19922ZM16.7508 6.40039H12.7992C12.6401 6.40039 12.4875 6.33718 12.375 6.22465C12.2624 6.11213 12.1992 5.95952 12.1992 5.80039V1.84879L16.7508 6.40039ZM10.9992 15.4004C10.9992 16.8326 10.4303 18.2061 9.41759 19.2188C8.4049 20.2315 7.03139 20.8004 5.59922 20.8004C4.16705 20.8004 2.79354 20.2315 1.78084 19.2188C0.768146 18.2061 0.199219 16.8326 0.199219 15.4004C0.199219 13.9682 0.768146 12.5947 1.78084 11.582C2.79354 10.5693 4.16705 10.0004 5.59922 10.0004C7.03139 10.0004 8.4049 10.5693 9.41759 11.582C10.4303 12.5947 10.9992 13.9682 10.9992 15.4004ZM5.59922 12.4004C5.44009 12.4004 5.28748 12.4636 5.17495 12.5761C5.06243 12.6886 4.99922 12.8413 4.99922 13.0004V15.4004C4.99922 15.5595 5.06243 15.7121 5.17495 15.8247C5.28748 15.9372 5.44009 16.0004 5.59922 16.0004C5.75835 16.0004 5.91096 15.9372 6.02348 15.8247C6.136 15.7121 6.19922 15.5595 6.19922 15.4004V13.0004C6.19922 12.8413 6.136 12.6886 6.02348 12.5761C5.91096 12.4636 5.75835 12.4004 5.59922 12.4004ZM5.59922 18.5504C5.79813 18.5504 5.9889 18.4714 6.12955 18.3307C6.2702 18.1901 6.34922 17.9993 6.34922 17.8004C6.34922 17.6015 6.2702 17.4107 6.12955 17.2701C5.9889 17.1294 5.79813 17.0504 5.59922 17.0504C5.40031 17.0504 5.20954 17.1294 5.06889 17.2701C4.92824 17.4107 4.84922 17.6015 4.84922 17.8004C4.84922 17.9993 4.92824 18.1901 5.06889 18.3307C5.20954 18.4714 5.40031 18.5504 5.59922 18.5504Z" fill="currentColor" />
        </svg>
    );
}

export function CategoryIcon(props) {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path fill="none" d="M17 10C18.6569 10 20 8.65685 20 7C20 5.34315 18.6569 4 17 4C15.3431 4 14 5.34315 14 7C14 8.65685 15.3431 10 17 10Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <path fill="none" d="M7 20C8.65685 20 10 18.6569 10 17C10 15.3431 8.65685 14 7 14C5.34315 14 4 15.3431 4 17C4 18.6569 5.34315 20 7 20Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <path fill="none" d="M14 14H20V19C20 19.2652 19.8946 19.5196 19.7071 19.7071C19.5196 19.8946 19.2652 20 19 20H15C14.7348 20 14.4804 19.8946 14.2929 19.7071C14.1054 19.5196 14 19.2652 14 19V14ZM4 4H10V9C10 9.26522 9.89464 9.51957 9.70711 9.70711C9.51957 9.89464 9.26522 10 9 10H5C4.73478 10 4.48043 9.89464 4.29289 9.70711C4.10536 9.51957 4 9.26522 4 9V4Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function RowEditIcon(props) {
    return (
        <svg width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <g>
                <path d="M5.16429 15.0438C4.94571 15.2513 4.63919 15.375 4.29566 15.3791H4.27792C4.16002 15.3791 4.12501 15.3776 4.07088 15.3648L4.05751 15.3616L4.04399 15.3592L1.87557 14.9696L1.87558 14.9696L1.86858 14.9684C1.40035 14.8912 1.00693 14.5206 0.900666 14.0572L0.551616 12.0128C0.551562 12.0124 0.551509 12.0121 0.551455 12.0118C0.491802 11.651 0.608152 11.2837 0.878816 11.0034L11.4906 0.926249L11.5962 1.033L1.00332 11.0922L1.34762 11.4548L1.00332 11.0922C0.767175 11.3164 0.649871 11.6511 0.708563 11.9863L0.70843 11.9863L0.710706 11.9977L1.11903 14.0474C1.19187 14.4876 1.56221 14.7746 1.93544 14.863L1.94881 14.8662L1.96233 14.8686L4.13076 15.2582L4.13074 15.2583L4.14118 15.2599C4.46441 15.311 4.79795 15.2121 5.03236 14.9895L15.7277 4.83295C15.9237 4.64684 16.03 4.37238 16.03 4.10858C16.03 3.80968 15.897 3.59048 15.7759 3.43709L15.7537 3.40892L15.7277 3.38421L13.149 0.935466L13.1233 0.911065L13.0945 0.890531C12.9326 0.775414 12.7142 0.659058 12.424 0.659058H11.8427C12.0204 0.567685 12.2217 0.518204 12.4241 0.518204C12.7661 0.518204 13.0527 0.636827 13.2812 0.853788L13.6246 0.492179L13.2812 0.853791L15.8599 3.30254C16.0841 3.51552 16.2023 3.80234 16.2023 4.08089C16.2023 4.38249 16.0877 4.64293 15.8599 4.85924L15.8594 4.85971L5.16452 15.0436C5.16444 15.0437 5.16437 15.0437 5.16429 15.0438Z" fill="currentColor" stroke="currentColor" />
                <path d="M13.7399 5.77871L10.4878 2.69049L10.5906 2.59294L13.8426 5.68115L13.7399 5.77871Z" fill="currentColor" stroke="currentColor" />
                <path d="M17.3757 15.9904H8.49713C8.17479 15.9904 7.91113 15.74 7.91113 15.4339C7.91113 15.1278 8.17481 14.8774 8.49713 14.8774H17.3757C17.6981 14.8774 17.9617 15.1278 17.9617 15.4339C17.9619 15.74 17.6981 15.9904 17.3757 15.9904Z" fill="currentColor" />
            </g>
        </svg>
    );
}

export function RowDeleteIcon(props) {
    return (
        <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <g>
                <path d="M13.9645 5.54636V15.7531C13.9645 16.3679 13.7153 16.926 13.314 17.3301C12.9127 17.7347 12.3592 17.986 11.7502 17.986H4.0005C3.39078 17.986 2.83733 17.7347 2.43665 17.3301C2.03536 16.9254 1.78618 16.3673 1.78618 15.7531V5.54636H1.74927C1.27247 5.54636 0.839113 5.34964 0.525458 5.03322C0.211816 4.71695 0.0166016 4.27994 0.0166016 3.79913C0.0166016 3.31833 0.211682 2.8808 0.525458 2.56454C0.8391 2.24827 1.27296 2.05207 1.74927 2.05207H5.42394C5.51981 1.54903 5.76512 1.09989 6.10965 0.751308C6.56171 0.295451 7.18567 0.0136719 7.87536 0.0136719C8.56495 0.0136719 9.18901 0.295567 9.64107 0.751308C9.98612 1.09926 10.2309 1.54903 10.3268 2.05207H14.0015C14.4783 2.05207 14.9116 2.24828 15.2253 2.56454C15.5389 2.88082 15.7341 3.31833 15.7341 3.79863C15.7341 4.2801 15.539 4.71697 15.2253 5.03322C14.9116 5.3495 14.4778 5.54636 14.0015 5.54636H13.9645ZM6.40513 2.05158H9.34608C9.26995 1.81427 9.13883 1.60191 8.96848 1.42948C8.68893 1.14759 8.30261 0.973098 7.87592 0.973098C7.44922 0.973098 7.06279 1.14759 6.78336 1.42948C6.6125 1.60177 6.48177 1.81414 6.40575 2.05158H6.40513ZM10.0132 8.89952C10.0132 8.63429 10.2265 8.41921 10.4895 8.41921C10.7525 8.41921 10.9653 8.63428 10.9653 8.89952V14.3869C10.9653 14.6521 10.752 14.8672 10.4895 14.8672C10.2265 14.8672 10.0132 14.6521 10.0132 14.3869V8.89952ZM7.39974 7.98287C7.39974 7.71765 7.61302 7.50256 7.87552 7.50256C8.13854 7.50256 8.35131 7.71764 8.35131 7.98287V15.3033C8.35131 15.5685 8.13802 15.7836 7.87552 15.7836C7.61251 15.7836 7.39974 15.5685 7.39974 15.3033V7.98287ZM4.78564 8.89952C4.78564 8.63429 4.99892 8.41921 5.26142 8.41921C5.52443 8.41921 5.73772 8.63428 5.73772 8.89952V14.3869C5.73772 14.6521 5.52444 14.8672 5.26142 14.8672C4.99839 14.8672 4.78564 14.6521 4.78564 14.3869V8.89952ZM2.7383 5.54636V15.7531C2.7383 16.1027 2.88057 16.4207 3.10925 16.6519C3.33804 16.8826 3.65387 17.026 4.00056 17.026H11.7502C12.0969 17.026 12.4122 16.8825 12.6415 16.6519C12.8703 16.4212 13.0125 16.1027 13.0125 15.7531V5.54636H2.73823H2.7383ZM14.0015 3.012H1.749C1.53457 3.012 1.33937 3.1004 1.19825 3.24374C1.05661 3.38656 0.96843 3.58343 0.96843 3.79913C0.96843 4.01537 1.05661 4.2122 1.19825 4.35504C1.33988 4.49787 1.5351 4.58679 1.749 4.58679H14.0018C14.2163 4.58679 14.4115 4.49787 14.5526 4.35504C14.6942 4.21222 14.7824 4.01536 14.7824 3.79966C14.7824 3.58342 14.6942 3.38658 14.5526 3.24374C14.411 3.10092 14.2158 3.012 14.0018 3.012H14.0015Z" fill="#161419" />
            </g>
        </svg>
    );
}

export function FileDeleteIcon(props) {
    return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M14.1067 6.30982V14.2606C14.1067 14.7396 13.9051 15.1743 13.5803 15.489C13.2555 15.8043 12.8075 16 12.3146 16H6.04263C5.54916 16 5.10124 15.8043 4.77697 15.489C4.45219 15.1738 4.25052 14.739 4.25052 14.2606V6.30982H4.22065C3.83476 6.30982 3.48404 6.15658 3.23019 5.9101C2.97635 5.66373 2.81836 5.32331 2.81836 4.94878C2.81836 4.57424 2.97624 4.23342 3.23019 3.98706C3.48403 3.74069 3.83516 3.58786 4.22065 3.58786H7.19465C7.27224 3.19601 7.47078 2.84614 7.74962 2.5746C8.11548 2.2195 8.62047 2 9.17865 2C9.73675 2 10.2418 2.21959 10.6077 2.5746C10.8869 2.84565 11.0851 3.19601 11.1626 3.58786H14.1366C14.5225 3.58786 14.8733 3.7407 15.1271 3.98706C15.3809 4.23344 15.5389 4.57424 15.5389 4.94839C15.5389 5.32344 15.381 5.66375 15.1271 5.9101C14.8733 6.15648 14.5221 6.30982 14.1366 6.30982H14.1067ZM7.98875 3.58748H10.3689C10.3073 3.40262 10.2012 3.2372 10.0633 3.10288C9.83709 2.88329 9.52443 2.74737 9.1791 2.74737C8.83376 2.74737 8.52101 2.88329 8.29486 3.10288C8.15659 3.23709 8.05027 3.40252 7.98875 3.58748ZM10.9088 8.92185C10.9088 8.71525 11.0815 8.5477 11.2943 8.5477C11.5072 8.5477 11.6794 8.71524 11.6794 8.92185V13.1964C11.6794 13.403 11.5068 13.5705 11.2943 13.5705C11.0815 13.5705 10.9088 13.403 10.9088 13.1964V8.92185ZM8.79372 8.20781C8.79372 8.00121 8.96633 7.83366 9.17878 7.83366C9.39164 7.83366 9.56384 8.0012 9.56384 8.20781V13.9102C9.56384 14.1168 9.39123 14.2844 9.17878 14.2844C8.96592 14.2844 8.79372 14.1169 8.79372 13.9102V8.20781ZM6.67806 8.92185C6.67806 8.71525 6.85067 8.5477 7.06312 8.5477C7.27598 8.5477 7.4486 8.71524 7.4486 8.92185V13.1964C7.4486 13.403 7.27599 13.5705 7.06312 13.5705C6.85024 13.5705 6.67806 13.403 6.67806 13.1964V8.92185ZM5.0211 6.30982V14.2606C5.0211 14.5329 5.13624 14.7806 5.32131 14.9608C5.50648 15.1405 5.76209 15.2521 6.04268 15.2521H12.3147C12.5953 15.2521 12.8505 15.1404 13.036 14.9608C13.2212 14.781 13.3362 14.5329 13.3362 14.2606V6.30982H5.0211ZM14.1367 4.33562H4.22043C4.04689 4.33562 3.88891 4.40449 3.77469 4.51614C3.66007 4.6274 3.5887 4.78075 3.5887 4.94878C3.5887 5.11722 3.66007 5.27055 3.77469 5.38182C3.88932 5.49307 4.04732 5.56234 4.22043 5.56234H14.137C14.3105 5.56234 14.4685 5.49307 14.5827 5.38182C14.6973 5.27056 14.7687 5.11721 14.7687 4.94919C14.7687 4.78074 14.6973 4.62741 14.5827 4.51614C14.4681 4.40489 14.3098 4.33562 14.1367 4.33562Z" fill="#161419" />
        </svg>
    );
}

export function ColumnsIcon(props) {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M15 5v14M9 5v14M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1" />
        </svg>
    );
}

export function ClosedCaseIcon(props) {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path fill="none" stroke="currentColor" d="m17 21l5-5m0 5l-5-5m2.5-2v-1.5c0-1.886 0-2.828-.586-3.414S17.386 8.5 15.5 8.5h-1.343c-.818 0-1.226 0-1.594-.152s-.657-.442-1.235-1.02l-.656-.656c-.578-.578-.868-.868-1.235-1.02S8.66 5.5 7.843 5.5H7.5c-1.886 0-2.828 0-3.414.586S3.5 7.614 3.5 9.5v5c0 1.886 0 2.828.586 3.414s1.528.586 3.414.586H15" strokeWidth="1.4" />
        </svg>
    );
}

export function ExportIcon(props) {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M6.66683 8.33333L5.00016 8.33333C4.55813 8.33333 4.13421 8.50893 3.82165 8.82149C3.50909 9.13405 3.3335 9.55797 3.3335 10L3.3335 15.8333C3.3335 16.2754 3.50909 16.6993 3.82165 17.0118C4.13421 17.3244 4.55814 17.5 5.00016 17.5L15.0002 17.5C15.4422 17.5 15.8661 17.3244 16.1787 17.0118C16.4912 16.6993 16.6668 16.2754 16.6668 15.8333L16.6668 10C16.6668 9.55797 16.4912 9.13405 16.1787 8.82149C15.8661 8.50893 15.4422 8.33333 15.0002 8.33333L13.3335 8.33333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 14.1667L10 2.5M10 2.5L7.5 5M10 2.5L12.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function LiveWatcherIcon(props) {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-17.87a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.85" />
        </svg>
    );
}

export function LiveArrowIcon(props) {
    return (
        <svg width="14" height="14" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path fill="currentColor" stroke="currentColor" strokeLinejoin="round" strokeWidth="4" d="M36 19L24 31L12 19z" />
        </svg>
    );
}

export function TimerIcon(props) {
    return (
        <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M17.2918 11.5417C17.2918 15.5667 14.0252 18.8333 10.0002 18.8333C5.97516 18.8333 2.7085 15.5667 2.7085 11.5417C2.7085 7.51667 5.97516 4.25 10.0002 4.25C14.0252 4.25 17.2918 7.51667 17.2918 11.5417Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 7.16667V11.3333" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7.5 2.16667H12.5" stroke="currentColor" strokeWidth="1" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function SummaryFolderIcon(props) {
    return (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44" />
        </svg>
    );
}

export function SummaryFlagIcon(props) {
    return (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" d="M5 22v-8m0 0V4m0 10l2.47-.494a8.7 8.7 0 0 1 4.925.452a8.68 8.68 0 0 0 5.327.361l.214-.053A1.404 1.404 0 0 0 19 12.904V5.537a1.2 1.2 0 0 0-1.49-1.164a8 8 0 0 1-4.911-.334l-.204-.081a8.7 8.7 0 0 0-4.924-.452L5 4m0 0V2" />
        </svg>
    );
}

export function SummaryProgressIcon(props) {
    return (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V3m0 18v-2m7-7h2M3 12h3m11.657-5.657l.707-.707M5.636 18.364L7.05 16.95m9.9 0l1.414 1.414M5.636 5.636l2.121 2.121" />
        </svg>
    );
}

export function SparkleIcon(props) {
    return (
        <svg width="20" height="20" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path fill="currentColor" d="M17.457 31.51a2.67 2.67 0 0 0 3.08.008c.404-.288.722-.682.916-1.139l1.236-3.769a6.16 6.16 0 0 1 3.9-3.9l3.631-1.183a2.67 2.67 0 0 0 0-5.036l-3.7-1.193a6.18 6.18 0 0 1-3.895-3.888l-1.179-3.629a2.66 2.66 0 0 0-.976-1.291a2.71 2.71 0 0 0-3.085 0a2.68 2.68 0 0 0-.987 1.32l-1.193 3.667a6.17 6.17 0 0 1-3.796 3.818l-3.627 1.178a2.67 2.67 0 0 0 .03 5.047l3.587 1.165a6.19 6.19 0 0 1 3.902 3.91l1.18 3.623c.183.521.524.973.975 1.292m15.418 9.132a1.95 1.95 0 0 0 1.124.359l.005.003a1.95 1.95 0 0 0 1.844-1.328l.569-1.75a2.38 2.38 0 0 1 1.499-1.502l1.79-.582a1.946 1.946 0 0 0 .94-2.958a1.96 1.96 0 0 0-1.005-.73l-1.757-.569a2.38 2.38 0 0 1-1.5-1.5l-.582-1.789a1.944 1.944 0 0 0-3.679.03l-.572 1.757a2.38 2.38 0 0 1-1.46 1.495l-1.79.582a1.943 1.943 0 0 0 .029 3.677l1.752.57a2.37 2.37 0 0 1 1.5 1.506l.582 1.788c.134.38.382.709.71.941" />
        </svg>
    );
}

export function PreliminaryIcon(props) {
    return (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 20.777a9 9 0 0 1-2.48-.969M14 3.223a9.003 9.003 0 0 1 0 17.554m-9.421-3.684a9 9 0 0 1-1.227-2.592M3.124 10.5c.16-.95.468-1.85.9-2.675l.169-.305m2.714-2.941A9 9 0 0 1 10 3.223M12 9l-2 3h4l-2 3" />
        </svg>
    );
}

export function DownloadAllIcon(props) {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path fill="currentColor" d="m12 15.577l-3.539-3.538l.708-.72L11.5 13.65V5h1v8.65l2.33-2.33l.709.719zM6.616 19q-.691 0-1.153-.462T5 17.384v-2.423h1v2.423q0 .231.192.424t.423.192h10.77q.23 0 .423-.192t.192-.424v-2.423h1v2.423q0 .691-.462 1.153T17.384 19z" />
        </svg>
    );
}

export function ModalResetIcon(props) {
    return (
        <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <rect y="0.0742188" width="24" height="24.1272" rx="12" fill="#BFCFEB" fillOpacity="0.2" />
            <path d="M12.0001 17.1667C13.3029 17.1667 14.4063 16.7146 15.3105 15.8104C16.2147 14.9063 16.6667 13.8028 16.6667 12.5C16.6667 11.1972 16.2147 10.0938 15.3105 9.1896C14.4063 8.28543 13.3029 7.83335 12.0001 7.83335C11.3292 7.83335 10.6876 7.97179 10.0751 8.24868C9.46258 8.52557 8.93758 8.92185 8.50008 9.43751V8.41668C8.50008 8.2514 8.44408 8.11296 8.33208 8.00135C8.22008 7.88973 8.08164 7.83373 7.91675 7.83335C7.75186 7.83296 7.61322 7.88896 7.50083 8.00135C7.38844 8.11373 7.33264 8.25218 7.33341 8.41668V11.3333C7.33341 11.4986 7.38941 11.6373 7.50141 11.7493C7.61341 11.8613 7.75186 11.9171 7.91675 11.9167H10.8334C10.9987 11.9167 11.1371 11.8607 11.2487 11.7487C11.3604 11.6367 11.4164 11.4982 11.4167 11.3333C11.4171 11.1685 11.3611 11.03 11.2487 10.918C11.1364 10.806 10.9979 10.75 10.8334 10.75H8.96675C9.27786 10.2056 9.70311 9.77779 10.2425 9.46668C10.7819 9.15557 11.3677 9.00001 12.0001 9.00001C12.9723 9.00001 13.7987 9.34029 14.4792 10.0208C15.1598 10.7014 15.5001 11.5278 15.5001 12.5C15.5001 13.4722 15.1598 14.2986 14.4792 14.9792C13.7987 15.6597 12.9723 16 12.0001 16C11.339 16 10.7337 15.8324 10.1842 15.4972C9.63466 15.162 9.20941 14.7122 8.90841 14.1479C8.83064 14.0118 8.72116 13.9171 8.58 13.8638C8.43883 13.8106 8.29552 13.808 8.15008 13.8563C7.99452 13.9049 7.88272 14.007 7.81466 14.1625C7.74661 14.3181 7.75147 14.4639 7.82925 14.6C8.22786 15.3778 8.79661 16 9.5355 16.4667C10.2744 16.9333 11.0959 17.1667 12.0001 17.1667Z" fill="#09285F" />
        </svg>
    );
}

export function ModalCloseIcon(props) {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <rect width="24" height="24" rx="12" fill="#BFCFEB" fillOpacity="0.2" />
            <path d="M14.7871 9.01221L9.0124 14.7869" stroke="#09285F" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9.01367 9.01221L14.7884 14.7869" stroke="#09285F" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function RemoveIcon(props) {
    return (
        <svg width="8" height="8" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M10.5371 1.46289L1.46257 10.5374" stroke="#09285F" strokeWidth="2.0" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M1.46265 1.46289L10.5372 10.5374" stroke="#09285F" strokeWidth="2.0" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function BackArrowIcon(props) {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.44" d="M5 12h14M5 12l4 4m-4-4l4-4" />
        </svg>
    );
}

export function EddFormIcon(props) {
    return (
        <svg width="20" height="20" viewBox="674 442 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <circle cx="684" cy="452" r="10" fill="#FF784B" fillOpacity="0.1" />
            <path d="M686.293 452C686.901 452 687.484 452.241 687.913 452.671C688.343 453.101 688.585 453.684 688.585 454.292C688.585 454.899 688.343 455.482 687.913 455.912C687.484 456.342 686.901 456.583 686.293 456.583C685.685 456.583 685.102 456.342 684.673 455.912C684.243 455.482 684.001 454.899 684.001 454.292C684.001 453.684 684.243 453.101 684.673 452.671C685.102 452.241 685.685 452 686.293 452ZM680.876 450.905V454.396C680.876 454.579 680.945 454.755 681.069 454.89C681.193 455.025 681.363 455.108 681.546 455.122L681.605 455.125H683.715C683.787 455.347 683.887 455.557 684.011 455.75L681.605 455.75C681.26 455.75 680.927 455.618 680.675 455.38C680.424 455.143 680.273 454.818 680.253 454.472L680.251 454.396V450.905C680.453 450.977 680.674 450.977 680.876 450.905ZM686.71 455.334H685.876L685.879 455.382C685.892 455.488 685.944 455.585 686.025 455.653C686.107 455.721 686.211 455.755 686.317 455.749C686.423 455.743 686.523 455.697 686.596 455.62C686.669 455.542 686.709 455.44 686.71 455.334ZM686.294 452.833L686.225 452.836C685.834 452.872 685.529 453.155 685.471 453.517L685.463 453.582L685.461 453.667V454.206L685.104 454.562C685.077 454.589 685.058 454.622 685.049 454.659C685.04 454.697 685.041 454.735 685.053 454.772C685.064 454.808 685.086 454.841 685.114 454.866C685.143 454.891 685.178 454.908 685.215 454.914L685.251 454.918H687.335C687.373 454.918 687.41 454.907 687.443 454.887C687.476 454.868 687.502 454.839 687.52 454.805C687.538 454.771 687.546 454.733 687.543 454.695C687.54 454.657 687.527 454.62 687.505 454.589L687.482 454.562L687.128 454.208V453.645L687.126 453.583C687.094 453.162 686.733 452.833 686.294 452.833ZM684.338 452.418C684.16 452.603 684.008 452.814 683.889 453.043H682.646C682.567 453.043 682.491 453.013 682.433 452.959C682.375 452.905 682.34 452.831 682.335 452.752C682.329 452.673 682.354 452.595 682.404 452.533C682.454 452.472 682.525 452.432 682.604 452.421L682.646 452.418H684.338ZM686.397 448.25C686.743 448.25 687.076 448.382 687.327 448.62C687.579 448.857 687.73 449.182 687.749 449.527L687.751 449.604V452.009C687.556 451.884 687.346 451.785 687.126 451.714V449.604C687.126 449.421 687.057 449.245 686.934 449.11C686.81 448.976 686.64 448.893 686.457 448.877L686.397 448.875H681.605C681.355 448.875 681.135 449.001 681.003 449.193C680.802 449.085 680.567 449.055 680.345 449.109C680.439 448.868 680.601 448.659 680.811 448.507C681.021 448.355 681.27 448.267 681.529 448.252L681.605 448.25H686.397ZM685.356 450.957C685.435 450.957 685.512 450.987 685.57 451.041C685.627 451.095 685.663 451.169 685.668 451.248C685.673 451.327 685.649 451.405 685.599 451.466C685.549 451.528 685.477 451.568 685.399 451.579L685.356 451.582H682.646C682.567 451.582 682.491 451.552 682.433 451.498C682.375 451.443 682.34 451.369 682.335 451.29C682.329 451.211 682.354 451.133 682.404 451.072C682.454 451.011 682.525 450.97 682.604 450.96L682.646 450.957H685.356ZM680.564 449.5C680.702 449.5 680.834 449.555 680.932 449.653C681.03 449.75 681.085 449.883 681.085 450.021C681.085 450.159 681.03 450.291 680.932 450.389C680.834 450.487 680.702 450.542 680.564 450.542C680.426 450.542 680.293 450.487 680.196 450.389C680.098 450.291 680.043 450.159 680.043 450.021C680.043 449.883 680.098 449.75 680.196 449.653C680.293 449.555 680.426 449.5 680.564 449.5Z" fill="#FF784B" />
        </svg>
    );
}

export function HeadlineLinkIcon(props) {
    return (
        <svg width="18" height="18" viewBox="372 198 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M378.751 209.25L383.251 204.75M380.251 202.5L380.598 202.098C381.301 201.395 382.255 201 383.25 201C384.245 201 385.198 201.395 385.902 202.099C386.605 202.802 387 203.756 387 204.75C387 205.745 386.605 206.699 385.901 207.402L385.501 207.75M381.751 211.5L381.453 211.901C380.741 212.604 379.781 212.998 378.78 212.998C377.78 212.998 376.819 212.604 376.108 211.901C375.757 211.554 375.478 211.141 375.288 210.686C375.098 210.231 375 209.742 375 209.249C375 208.756 375.098 208.267 375.288 207.812C375.478 207.357 375.757 206.944 376.108 206.597L376.501 206.25" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" stroke="#5E86C1" />
        </svg>
    );
}

export function PinIcon(props) {
    return (
        <svg width="12" height="12" viewBox="984 561 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M991.053 562.332C991.367 562.124 991.899 561.975 992.3 562.377L994.624 564.701C995.027 565.103 994.878 565.635 994.669 565.948C994.556 566.118 994.409 566.263 994.238 566.373C994.071 566.48 993.86 566.56 993.632 566.548C993.522 566.541 993.412 566.529 993.303 566.513L993.269 566.508C993.152 566.491 993.034 566.479 992.916 566.471C992.664 566.459 992.567 566.501 992.536 566.531L991.291 567.777C991.251 567.817 991.201 567.906 991.163 568.077C991.126 568.242 991.11 568.445 991.106 568.67C991.103 568.886 991.11 569.107 991.118 569.32L991.119 569.343C991.126 569.555 991.134 569.771 991.123 569.94C991.091 570.456 990.689 570.835 990.294 571.011C989.899 571.186 989.336 571.229 988.944 570.837L987.819 569.712L985.767 571.765C985.732 571.802 985.691 571.831 985.645 571.852C985.599 571.872 985.549 571.883 985.499 571.884C985.448 571.885 985.398 571.876 985.352 571.857C985.305 571.838 985.263 571.81 985.227 571.774C985.191 571.739 985.163 571.696 985.144 571.65C985.126 571.603 985.116 571.553 985.117 571.503C985.118 571.452 985.129 571.403 985.15 571.357C985.17 571.311 985.2 571.269 985.237 571.235L987.289 569.182L986.164 568.057C985.772 567.665 985.815 567.102 985.991 566.707C986.166 566.312 986.546 565.911 987.061 565.878C987.231 565.868 987.447 565.875 987.658 565.883L987.682 565.883C987.895 565.891 988.116 565.899 988.332 565.895C988.557 565.891 988.76 565.875 988.925 565.839C989.096 565.801 989.185 565.75 989.225 565.71L990.47 564.465C990.5 564.435 990.543 564.337 990.53 564.085C990.522 563.967 990.51 563.849 990.493 563.732L990.489 563.698C990.473 563.589 990.461 563.479 990.453 563.369C990.441 563.141 990.521 562.93 990.627 562.763C990.735 562.593 990.885 562.443 991.053 562.332Z" fill="#AA263C" />
        </svg>
    );
}

export function OpenTabIcon(props) {
    return (
        <svg width="20" height="20" viewBox="915 436 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M924.516 442C924.383 442 924.256 442.053 924.162 442.146C924.069 442.24 924.016 442.367 924.016 442.5C924.016 442.633 924.069 442.76 924.162 442.854C924.256 442.947 924.383 443 924.516 443H927.293L923.146 447.146C923.1 447.192 923.063 447.248 923.037 447.308C923.012 447.369 922.999 447.434 922.999 447.5C922.999 447.566 923.012 447.631 923.037 447.692C923.063 447.752 923.1 447.808 923.146 447.854C923.192 447.9 923.248 447.937 923.308 447.963C923.369 447.988 923.434 448.001 923.5 448.001C923.566 448.001 923.631 447.988 923.692 447.963C923.752 447.937 923.808 447.9 923.854 447.854L928 443.707V446.484C928 446.617 928.053 446.744 928.146 446.838C928.24 446.931 928.367 446.984 928.5 446.984C928.633 446.984 928.76 446.931 928.854 446.838C928.947 446.744 929 446.617 929 446.484V442.5C929 442.367 928.947 442.24 928.854 442.146C928.76 442.053 928.633 442 928.5 442H924.516ZM927.766 453C928.362 453 928.938 452.788 929.39 452.401C929.843 452.014 930.143 451.478 930.236 450.89C930.747 450.733 931.194 450.416 931.511 449.985C931.829 449.555 932 449.035 932 448.5V441.5C932 440.837 931.737 440.201 931.268 439.732C930.799 439.263 930.163 439 929.5 439H922.5C921.959 439 921.433 439.175 921.001 439.499C920.568 439.823 920.252 440.278 920.1 440.797C919.514 440.892 918.98 441.193 918.596 441.645C918.211 442.097 918 442.672 918 443.266V449.5C918 450.428 918.369 451.318 919.025 451.975C919.682 452.631 920.572 453 921.5 453H927.766ZM919 443.266C919 442.956 919.096 442.653 919.275 442.399C919.454 442.145 919.707 441.953 920 441.85V448.5C920 449.163 920.263 449.799 920.732 450.268C921.201 450.737 921.837 451 922.5 451H929.18C929.077 451.292 928.885 451.546 928.632 451.725C928.379 451.904 928.076 452 927.766 452H921.5C920.837 452 920.201 451.737 919.732 451.268C919.263 450.799 919 450.163 919 449.5V443.266ZM922.5 440H929.5C929.898 440 930.279 440.158 930.561 440.439C930.842 440.721 931 441.102 931 441.5V448.5C931 448.898 930.842 449.279 930.561 449.561C930.279 449.842 929.898 450 929.5 450H922.5C922.102 450 921.721 449.842 921.439 449.561C921.158 449.279 921 448.898 921 448.5V441.5C921 441.102 921.158 440.721 921.439 440.439C921.721 440.158 922.102 440 922.5 440Z" fill="#161419" />
        </svg>
    );
}

export function TotalHitsIcon({ color = "#264886", ...props }) {
    return (
        <svg width="40" height="40" viewBox="282 358 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <rect x="282" y="358" width="40" height="40" rx="20" fill={color} />
            <path d="M296.167 371.333H307.833C308.754 371.333 309.5 372.079 309.5 373C309.5 373.92 308.754 374.666 307.833 374.666H296.167C295.246 374.666 294.5 373.92 294.5 373C294.5 372.079 295.246 371.333 296.167 371.333Z" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
            <path d="M296.168 374.666V382.999C296.168 383.441 296.344 383.865 296.656 384.178C296.969 384.49 297.393 384.666 297.835 384.666H306.168C306.61 384.666 307.034 384.49 307.346 384.178C307.659 383.865 307.835 383.441 307.835 382.999V374.666" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
            <path d="M300.332 378H303.665" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
        </svg>
    );
}

export function StrongHitsIcon(props) {
    return (
        <svg width="40" height="40" viewBox="671 358 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <rect x="671" y="358" width="40" height="40" rx="20" fill="#E53935" />
            <path d="M686.074 379.067H688.649V385.067C688.649 386.467 689.407 386.75 690.332 385.7L696.641 378.533C697.416 377.658 697.091 376.933 695.916 376.933H693.341V370.933C693.341 369.533 692.582 369.25 691.657 370.3L685.349 377.467C684.582 378.35 684.907 379.067 686.074 379.067Z" strokeWidth="1.4" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
        </svg>
    );
}

export function WeakHitsIcon(props) {
    return (
        <svg width="40" height="40" viewBox="1061 358 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <rect x="1061" y="358" width="40" height="40" rx="20" fill="#EFBB00" />
            <path d="M1088.5 378C1088.5 382.142 1085.14 385.5 1081 385.5C1076.86 385.5 1073.5 382.142 1073.5 378C1073.5 373.858 1076.86 370.5 1081 370.5C1085.14 370.5 1088.5 373.858 1088.5 378Z" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
            <path d="M1081 374.667V378Z" fill="white" />
            <path d="M1081 374.667V378" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
            <path d="M1081 381.333H1081.01Z" fill="white" />
            <path d="M1081 381.333H1081.01" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
        </svg>
    );
}

export function ConfirmAlertIcon(props) {
    return (
        <svg width="80" height="80" viewBox="465 183 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M505 189.25C486.36 189.25 471.25 204.36 471.25 223C471.25 241.64 486.36 256.75 505 256.75C523.64 256.75 538.75 241.64 538.75 223C538.75 204.36 523.64 189.25 505 189.25Z" fillRule="evenodd" clipRule="evenodd" fill="#DDA000" />
            <path d="M506.377 232.643H505.171C504.173 232.643 503.363 231.833 503.363 230.835V207.933C503.363 206.934 504.173 206.125 505.171 206.125H506.377C507.375 206.125 508.185 206.934 508.185 207.933V230.835C508.185 231.833 507.375 232.643 506.377 232.643Z" fillRule="evenodd" clipRule="evenodd" fill="white" />
            <path d="M506.377 240.055H505.171C504.173 240.055 503.363 239.245 503.363 238.247V237.041C503.363 236.043 504.173 235.233 505.171 235.233H506.377C507.375 235.233 508.185 236.043 508.185 237.041V238.247C508.185 239.245 507.375 240.055 506.377 240.055Z" fillRule="evenodd" clipRule="evenodd" fill="white" />
        </svg>
    );
}

export function UsageAidaIcon(props) {
    return (
        <svg width="24" height="24" viewBox="342 740 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M364.75 752C364.75 757.937 359.937 762.75 354 762.75C348.063 762.75 343.25 757.937 343.25 752C343.25 746.063 348.063 741.25 354 741.25C359.937 741.25 364.75 746.063 364.75 752Z" strokeLinecap="round" strokeLinejoin="round" stroke="#264886" />
            <path d="M361.831 752C361.831 756.324 358.325 759.83 354.001 759.83C349.677 759.83 346.172 756.324 346.172 752C346.172 747.676 349.677 744.171 354.001 744.171C358.325 744.171 361.831 747.676 361.831 752Z" strokeLinecap="round" strokeLinejoin="round" stroke="#264886" />
            <path d="M358.929 752C358.929 754.721 356.723 756.928 354.002 756.928C351.28 756.928 349.074 754.721 349.074 752C349.074 749.279 351.28 747.073 354.002 747.073C356.723 747.073 358.929 749.279 358.929 752Z" strokeLinecap="round" strokeLinejoin="round" stroke="#264886" />
        </svg>
    );
}

export function UsageUboIcon(props) {
    return (
        <svg width="59" height="24" viewBox="716 740 59 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M725.248 764C723.42 764 721.809 763.627 720.417 762.88C719.035 762.133 717.951 761.083 717.164 759.728C716.388 758.373 716 756.784 716 754.96V740.512L719.891 740.48V754.864C719.891 755.728 720.034 756.501 720.321 757.184C720.619 757.867 721.017 758.448 721.517 758.928C722.017 759.397 722.591 759.755 723.239 760C723.888 760.245 724.557 760.368 725.248 760.368C725.96 760.368 726.635 760.245 727.273 760C727.922 759.744 728.496 759.381 728.995 758.912C729.495 758.432 729.888 757.851 730.175 757.168C730.462 756.485 730.606 755.717 730.606 754.864V740.48H734.496V754.96C734.496 756.784 734.103 758.373 733.316 759.728C732.54 761.083 731.456 762.133 730.064 762.88C728.682 763.627 727.077 764 725.248 764Z" fill="#09285F" />
            <path d="M735.763 763.52V740.48H744.868C746.42 740.48 747.69 740.795 748.679 741.424C749.678 742.043 750.417 742.837 750.895 743.808C751.384 744.779 751.629 745.781 751.629 746.816C751.629 748.085 751.326 749.163 750.72 750.048C750.125 750.933 749.311 751.531 748.28 751.84V751.04C749.726 751.371 750.821 752.059 751.565 753.104C752.32 754.149 752.697 755.339 752.697 756.672C752.697 758.037 752.437 759.232 751.916 760.256C751.395 761.28 750.619 762.08 749.588 762.656C748.567 763.232 747.302 763.52 745.793 763.52H735.763ZM739.654 759.888H745.315C745.984 759.888 746.585 759.755 747.116 759.488C747.648 759.211 748.062 758.827 748.36 758.336C748.668 757.835 748.822 757.243 748.822 756.56C748.822 755.941 748.69 755.387 748.424 754.896C748.158 754.405 747.77 754.016 747.26 753.728C746.75 753.429 746.138 753.28 745.426 753.28H739.654V759.888ZM739.654 749.68H744.82C745.373 749.68 745.867 749.573 746.303 749.36C746.739 749.147 747.084 748.832 747.34 748.416C747.595 748 747.722 747.488 747.722 746.88C747.722 746.08 747.467 745.413 746.957 744.88C746.447 744.347 745.734 744.08 744.82 744.08H739.654V749.68Z" fill="#09285F" />
            <path d="M763.998 764C761.702 764 759.735 763.499 758.098 762.496C756.461 761.483 755.201 760.075 754.319 758.272C753.447 756.469 753.012 754.379 753.012 752C753.012 749.621 753.447 747.531 754.319 745.728C755.201 743.925 756.461 742.523 758.098 741.52C759.735 740.507 761.702 740 763.998 740C766.294 740 768.26 740.507 769.898 741.52C771.545 742.523 772.805 743.925 773.677 745.728C774.559 747.531 775 749.621 775 752C775 754.379 774.559 756.469 773.677 758.272C772.805 760.075 771.545 761.483 769.898 762.496C768.26 763.499 766.294 764 763.998 764ZM763.998 760.368C765.539 760.379 766.82 760.037 767.841 759.344C768.872 758.651 769.642 757.675 770.153 756.416C770.674 755.157 770.934 753.685 770.934 752C770.934 750.315 770.674 748.853 770.153 747.616C769.642 746.368 768.872 745.397 767.841 744.704C766.82 744.011 765.539 743.653 763.998 743.632C762.456 743.621 761.176 743.963 760.155 744.656C759.135 745.349 758.364 746.325 757.843 747.584C757.333 748.843 757.078 750.315 757.078 752C757.078 753.685 757.333 755.152 757.843 756.4C758.353 757.637 759.119 758.603 760.139 759.296C761.17 759.989 762.456 760.347 763.998 760.368Z" fill="#09285F" />
        </svg>
    );
}

export function UsageProfileIcon(props) {
    return (
        <svg width="24" height="24" viewBox="716 314 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
            <path d="M726.332 330.593H720.031" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#264886" />
            <path d="M729.141 320.9H735.441" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#264886" />
            <path d="M724.726 320.846C724.726 319.551 723.668 318.5 722.363 318.5C721.058 318.5 720 319.551 720 320.846C720 322.142 721.058 323.193 722.363 323.193C723.668 323.193 724.726 322.142 724.726 320.846Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#264886" />
            <path d="M736 330.554C736 329.258 734.942 328.208 733.637 328.208C732.332 328.208 731.273 329.258 731.273 330.554C731.273 331.849 732.332 332.9 733.637 332.9C734.942 332.9 736 331.849 736 330.554Z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" stroke="#264886" />
        </svg>
    );
}
