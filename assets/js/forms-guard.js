/* Honeypot guard for the newsletter forms. A real person never fills this field. */
(function(){document.addEventListener('submit',function(e){var f=e.target;if(!f||!f.querySelector)return;var h=f.querySelector('input[name="website"]');if(h&&String(h.value).trim()){e.preventDefault();e.stopImmediatePropagation();h.value='';}},true);})();
