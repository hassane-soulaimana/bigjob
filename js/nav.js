const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
if (urlParams.get('disconnect')) {
    localStorage.clear();
}

// Read role from localStorage and normalize it. Handles:
// - plain strings like 'admin' or 'user'
// - JSON-encoded values like '"user"' or '{"role":"user"}'
// - accidental strings 'null'/'undefined' or empty values
let raw = localStorage.getItem('role');
let role = null;
if (raw !== null) {
    raw = raw.trim();
    if (raw === '' || raw === 'null' || raw === 'undefined' || raw === 'false' || raw === '0') {
        role = null;
    } else {
        try {
            const parsed = JSON.parse(raw);
            if (typeof parsed === 'string') role = parsed;
            else if (parsed && typeof parsed === 'object') role = parsed.role || parsed.name || null;
            else role = null;
        } catch (e) {
            // not JSON, use raw string
            role = raw;
        }
    }
}

if (role !== null) {
    document.querySelectorAll('.connected').forEach((item)=>{item.style.display='block'});
    document.querySelectorAll('.disconnected').forEach((item)=>{item.style.display='none'});
    document.querySelectorAll('.admined').forEach((item)=>{item.style.display='none'}); 
    if(role==='admin' || role==='moderator'){
        document.querySelectorAll('.admined').forEach((item)=>{item.style.display='block'});}
}else{
    document.querySelectorAll('.disconnected').forEach((item)=>{item.style.display='block'});
    document.querySelectorAll('.connected').forEach((item)=>{item.style.display='none'}); 
    document.querySelectorAll('.admined').forEach((item)=>{item.style.display='none'}); 
}

// Highlight active nav link (Bootstrap: add 'active' to the matching .nav-link)
;(function(){
    const current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(a => {
        const href = a.getAttribute('href') || '';
        const target = href.split('/').pop();
        if (target === current) {
            a.classList.add('active');
        } else {
            a.classList.remove('active');
        }
    });
})();