/* Says so when the house does not come. All other messages live in the program, and the program may be what is missing. So this is a file of its own, */
/* loaded before it, in the plain language that very old browsers read. The program sends "homeworld:here" as soon as it runs. */
(function () {
  var here = false, box = null, held = [], old = !('noModule' in document.createElement('script'))
  function line() { return document.querySelector('#view .waiting') }
  /* Loads the page afresh. What this browser keeps of the site may be what is broken, so it goes first, but only when the host answers. */
  /* The number in the address gets past a store on the way that would still hand out the page from before. */
  function afresh() {
    var at = location.href.replace(/[?#][^]*$/, ''), base = at.replace(/[^\/]*$/, ''), time = new Date().getTime(), worker = navigator.serviceWorker, ask
    function go() { location.replace(at + '?' + time + location.hash) }
    function clean() {
      worker.getRegistration().then(function (r) { return r && r.scope === base ? r.unregister() : null }).then(function () { return caches.keys() }).then(function (l) {
        return Promise.all(l.filter(function (k) { return k.indexOf('homeworld-site ' + base + ' ') === 0 }).map(function (k) { return caches.delete(k) }))
      }).then(go, go)
    }
    if (!worker || !worker.controller || !window.caches) { go(); return }
    ask = new XMLHttpRequest(); ask.open('GET', base + 'sw.js?' + time); ask.timeout = 8000; ask.onload = function () { if (ask.status === 200) clean(); else go() }; ask.onerror = ask.ontimeout = go; ask.send()
  }
  function tell() {
    var view = document.getElementById('view'), wait = line(), title, text, again, links, i
    if (here || box) return
    if (!view) { setTimeout(tell, 50); return }
    title = document.createElement('h1'); title.appendChild(document.createTextNode('The house didn’t load.'))
    again = document.createElement('button'); again.type = 'button'; again.className = 'go'; again.appendChild(document.createTextNode('Try again')); again.onclick = afresh
    text = document.createElement('p'); text.appendChild(document.createTextNode(old ? 'This browser may be too old for it. A recent Chrome, Edge, Firefox or Safari works.' : 'It may have been updating just now. Reloading the page usually helps.'))
    box = document.createElement('div'); box.className = 'notice'; box.setAttribute('role', 'alert'); box.appendChild(title); box.appendChild(text); box.appendChild(again)
    /* A browser paints nothing while it waits for a style sheet, not even this. One that has not come makes way. */
    links = document.querySelectorAll('link[rel="stylesheet"]'); for (i = 0; i < links.length; i++) if (!links[i].sheet) { held.push(links[i]); links[i].parentNode.removeChild(links[i]) }
    if (wait) wait.style.display = 'none'
    view.appendChild(box)
  }
  /* The script itself did not come, or this browser cannot read it. Errors of anything else, such as an extension of the browser, are not meant. */
  function wrong(e) { var t = e.target; if (t && t.tagName === 'SCRIPT' ? t.type === 'module' : e.filename && e.filename.indexOf('/assets/') >= 0) tell() }
  var clock = setTimeout(tell, 25000)
  window.addEventListener('error', wrong, true)
  window.addEventListener('homeworld:here', function () {
    var wait = line(), i; here = true; if (/^\?\d{13}$/.test(location.search) && history.replaceState) history.replaceState(history.state, '', location.pathname + location.hash)
    clearTimeout(clock); window.removeEventListener('error', wrong, true)
    /* Late, but it came: the message goes, and the page is as it was. */
    if (box && box.parentNode) box.parentNode.removeChild(box)
    if (wait) wait.style.display = ''
    for (i = 0; i < held.length; i++) document.head.appendChild(held[i])
  })
  /* The program has a message of its own with such a button, for instance when a part is gone that it loads late. */
  window.addEventListener('homeworld:again', function (e) { e.preventDefault(); afresh() })
  /* A browser without this word never even tries to run the program. */
  if (old) tell()
})()
