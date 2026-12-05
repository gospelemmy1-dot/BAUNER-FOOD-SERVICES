// Edit product names and descriptions in each page's HTML. This script only handles the mobile navigation helper.
document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());});
