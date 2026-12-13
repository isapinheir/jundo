const theme = {
    breakpoints:{
        sm: '480px',
        md: '640px',
        lg: '900px',
        xl: '1100px',
    },
    styles: {
        glass:'background: var(--glass-bg);border: 1px solid var(--glass-border);box-shadow: var(--shadow-soft), var(--glass-inset);-webkit-backdrop-filter: var(--glass-blur);backdrop-filter: var(--glass-blur);'
    },
    icons:{
        house:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1z"/></svg>',
        boxes:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/></svg>',
        bag:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 8h12l1 12H5z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>',
        magnifyingGlass:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
    }
}

export default theme;