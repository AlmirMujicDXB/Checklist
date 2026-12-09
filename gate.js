/* Wolfi's checklists – simple password lock.
   Staff enter the password once per phone; it is remembered on that phone.
   Note: this is a light gate to keep casual visitors out, not real security. */
(function(){
  /* A page can use its own password: <script src="../gate.js" data-hash="SHA-256 of password" data-title="..."></script> */
  var me = document.currentScript, own = me && me.getAttribute("data-hash");
  var HASH = own || "1cb7c442c875cfb8a7023856825f251c80aa57890c97b5cc169924647e806c92";   /* default: SHA-256 of the workshop password */
  var KEY = own ? "wolfis-unlocked-" + own.slice(0, 12) : "wolfis-unlocked";
  var TITLE = (me && me.getAttribute("data-title")) || "Workshop checklists";
  try{ if(localStorage.getItem(KEY) === HASH) return; }catch(e){}
  var st = document.createElement("style");
  st.textContent = "body>*:not(#wgate){display:none!important}"
   + "#wgate{position:fixed;inset:0;z-index:9999;background:#111;color:#fff;display:flex;align-items:center;justify-content:center;padding:24px;font-family:Inter,'Segoe UI',Roboto,Arial,sans-serif}"
   + "#wgate form{width:100%;max-width:340px;text-align:center}"
   + "#wgate .lg{display:inline-block;background:#FFD100;color:#111;border-radius:8px;padding:10px 16px;line-height:1;margin-bottom:22px}"
   + "#wgate .lg b{display:block;font-weight:900;font-style:italic;font-size:28px}#wgate .lg small{display:block;font-weight:800;font-size:10px;letter-spacing:.32em;margin-top:5px}"
   + "#wgate h1{font-size:22px;margin:0 0 6px;color:#FFD100;text-transform:uppercase;letter-spacing:.04em}"
   + "#wgate p{margin:0 0 18px;color:#bbb;font-size:15px}"
   + "#wgate input{width:100%;font:inherit;font-size:18px;padding:14px;border-radius:12px;border:2px solid #444;background:#1c1c1c;color:#fff;text-align:center;outline:none}"
   + "#wgate input:focus{border-color:#FFD100}"
   + "#wgate button{width:100%;margin-top:12px;font:inherit;font-size:17px;font-weight:800;min-height:52px;border:0;border-radius:12px;background:#FFD100;color:#111;cursor:pointer}"
   + "#wgate .err{color:#ff8a8a;min-height:22px;margin-top:10px;font-size:14px}";
  document.head.appendChild(st);
  function sha(s){
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)).then(function(b){
      return Array.prototype.map.call(new Uint8Array(b), function(x){ return ("0"+x.toString(16)).slice(-2); }).join("");
    });
  }
  function show(){
    var g = document.createElement("div"); g.id = "wgate";
    g.innerHTML = '<form autocomplete="off"><div class="lg"><b>WOLFI\'S</b><small>BIKE SHOP</small></div>'
      + '<h1>' + TITLE.replace(/[<>&]/g, '') + '</h1><p>Enter the password</p>'
      + '<input type="password" id="wpw" inputmode="text" autocapitalize="off" aria-label="Password">'
      + '<button type="submit">Open</button><div class="err" id="werr"></div></form>';
    document.body.insertBefore(g, document.body.firstChild);
    var inp = document.getElementById("wpw"); inp.focus();
    g.querySelector("form").addEventListener("submit", function(e){
      e.preventDefault();
      sha(inp.value.trim().toLowerCase()).then(function(h){
        if(h === HASH){
          try{ localStorage.setItem(KEY, HASH); }catch(x){}
          g.remove(); st.remove();
          window.dispatchEvent(new Event("resize"));
        } else { document.getElementById("werr").textContent = "Wrong password – try again"; inp.value = ""; inp.focus(); }
      });
    });
  }
  if(document.body) show(); else document.addEventListener("DOMContentLoaded", show);
})();
