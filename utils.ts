
import DOMPurify from 'dompurify';

/**
 * Recursively decodes HTML entities.
 * Handles cases where content is double or triple escaped (e.g., &amp;lt; -> &lt; -> <).
 */
export const decodeHtml = (html: string): string => {
    let txt = document.createElement('textarea');
    let decoded = html;
    // Limit to 3 passes to prevent infinite loops, though 2 is usually sufficient
    for (let i = 0; i < 3; i++) {
        if (!decoded || (!decoded.includes('&lt;') && !decoded.includes('&amp;') && !decoded.includes('&gt;'))) {
            break;
        }
        txt.innerHTML = decoded;
        decoded = txt.value;
    }
    return decoded;
};

/**
 * Prepares HTML content for the Rich Text Editor.
 * Decodes HTML entities and strips specific internal artifacts to ensure clean editing.
 */
export const prepareForEditor = (html: string): string => {
    if (!html) return '';
    const decoded = decodeHtml(html);
    
    // Parse to remove artifacts
    const parser = new DOMParser();
    const doc = parser.parseFromString(decoded, 'text/html');
    
    // Remove Quill internal UI artifacts
    doc.querySelectorAll('.ql-ui, .ql-hidden, .ql-tooltip, .ql-clipboard').forEach(el => el.remove());
    
    // Remove MS Word specific styles or messy attributes if necessary
    // We keep data-list for now as Quill might use it to reconstruct lists, 
    // but typically Quill relies on its own delta or standard HTML lists.
    // doc.querySelectorAll('*').forEach(el => el.removeAttribute('style')); 

    return doc.body.innerHTML;
};

/**
 * Cleans and sanitizes HTML content for Frontend Display.
 */
export const cleanAndSanitizeHtml = (html: string): string => {
    if (!html) return '';

    // 1. Recursive Decode: Turn &lt;ol&gt; into <ol>
    const decodedHtml = decodeHtml(html);

    // 2. Sanitize to prevent XSS
    const sanitized = DOMPurify.sanitize(decodedHtml, {
        USE_PROFILES: { html: true },
        ADD_TAGS: ['iframe', 'img'], 
        ADD_ATTR: ['target', 'allowfullscreen', 'scrolling', 'frameborder', 'allow', 'class', 'src', 'href', 'loading', 'alt', 'data-list'],
    });

    // 3. DOM Manipulation for Cleanup
    const parser = new DOMParser();
    const doc = parser.parseFromString(sanitized, 'text/html');

    // Remove Quill internal UI artifacts
    doc.querySelectorAll('.ql-ui, .ql-hidden, .ql-tooltip, .ql-clipboard').forEach(el => el.remove());

    // Remove contenteditable attributes
    doc.querySelectorAll('[contenteditable]').forEach(el => el.removeAttribute('contenteditable'));

    // Remove inline styles (fixes Word copy-paste white backgrounds)
    doc.querySelectorAll('*').forEach(el => el.removeAttribute('style'));

    // Remove data-list attributes to let native <ol>/<ul> styling work without conflicts on frontend
    doc.querySelectorAll('[data-list]').forEach(el => el.removeAttribute('data-list'));

    // Enhance Images
    doc.querySelectorAll('img').forEach(img => {
        img.classList.add('rounded-xl', 'shadow-lg', 'my-8', 'w-full', 'object-cover');
        img.setAttribute('loading', 'lazy');
        img.setAttribute('onerror', "this.onerror=null;this.src='https://placehold.co/600x400/1e1e2a/FFF?text=Image+Not+Found';");
    });

    // Enhance Links
    doc.querySelectorAll('a').forEach(link => {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
        link.classList.add('text-brand-secondary', 'hover:text-brand-accent', 'transition-colors');
    });

    // Remove empty paragraphs (often left by editors) unless they have media
    doc.querySelectorAll('p').forEach(p => {
        if (!p.textContent?.trim() && !p.querySelector('img, iframe')) {
            p.remove();
        }
    });

    return doc.body.innerHTML;
};

/**
 * Generates a plain text excerpt.
 */
export const getExcerpt = (html: string, length: number = 150): string => {
    if (!html) return '';
    const decoded = decodeHtml(html);
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = DOMPurify.sanitize(decoded, { ALLOWED_TAGS: [] });
    const text = tempDiv.textContent || tempDiv.innerText || '';
    return text.length > length ? text.substring(0, length) + '...' : text;
};
