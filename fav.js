/* 收藏系统：跨页面共享（localStorage），无需后端 */
(function () {
  const KEY = "mc_favs_v1";
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } };
  const write = a => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} };

  function itemFrom(el) {
    return {
      u: el.dataset.id || "",
      t: el.dataset.t || "",
      cn: el.dataset.cn || "",
      c: el.dataset.c || "",
      v: el.dataset.v || "",
      s: el.dataset.s || "",
      il: el.dataset.il || "",
      i: el.dataset.i || "",
      vw: parseInt(el.dataset.vw || "0", 10) || 0
    };
  }
  function has(id) { return read().some(x => x.u === id); }

  function toggle(el) {
    const id = el.dataset.id;
    if (!id) return;
    const a = read();
    const i = a.findIndex(x => x.u === id);
    if (i >= 0) { a.splice(i, 1); toast("已取消收藏"); }
    else { a.unshift(itemFrom(el)); toast("已收藏 ★"); }
    write(a);
    sync();
  }

  function remove(id) {
    const a = read().filter(x => x.u !== id);
    write(a);
    sync();
  }

  function sync() {
    const set = new Set(read().map(x => x.u));
    document.querySelectorAll("[data-fav]").forEach(b => {
      const on = set.has(b.dataset.id);
      b.classList.toggle("on", on);
      b.textContent = on ? "★" : "☆";
      b.title = on ? "取消收藏" : "收藏";
    });
    document.querySelectorAll("[data-fav-count]").forEach(e => {
      e.textContent = set.size;
    });
  }

  let toastTimer = null;
  function toast(msg) {
    let el = document.getElementById("__fav_toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "__fav_toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.className = "show";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = ""; }, 1400);
  }

  const css = `
  .fav{position:absolute;top:6px;right:6px;z-index:3;width:26px;height:26px;line-height:1;
    border-radius:8px;border:1px solid #3a4150;background:#0d1014cc;color:#8b94a5;
    cursor:pointer;font-size:15px;padding:0;display:flex;align-items:center;justify-content:center;
    backdrop-filter:blur(4px);transition:.12s}
  .fav:hover{border-color:#d4a017;color:#ffd76a;transform:scale(1.08)}
  .fav.on{color:#ffd76a;border-color:#8a6d1f;background:#241d08cc;text-shadow:0 0 6px #ffd76aaa}
  .fav.btn-inline{position:static;width:auto;height:auto;padding:5px 10px;font-size:12px;border-radius:7px;gap:4px}
  #__fav_toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,20px);opacity:0;
    background:#1c2530;color:#e6e8ee;border:1px solid #33404f;padding:9px 18px;border-radius:999px;
    font-size:13px;pointer-events:none;transition:.22s;z-index:9999;box-shadow:0 8px 24px #0008}
  #__fav_toast.show{opacity:1;transform:translate(-50%,0)}
  `;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  document.addEventListener("click", e => {
    const btn = e.target.closest("[data-fav]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    toggle(btn);
  }, true);

  let mo = null;
  function observe() {
    if (mo || !document.body) return;
    let t = null;
    mo = new MutationObserver(() => {
      clearTimeout(t);
      t = setTimeout(sync, 60);
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  const ready = () => { sync(); observe(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();

  window.MCFav = { read, toggle, remove, sync, has, KEY };
})();
