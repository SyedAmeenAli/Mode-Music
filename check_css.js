fetch('http://localhost:3001').then(r=>r.text()).then(t => { const m = t.match(/<link[^>]*rel=[\"']stylesheet[\"'][^>]*href=[\"']([^\"']+)[\"']/g); console.log(m ? m.join('\n') : 'NONE'); });
