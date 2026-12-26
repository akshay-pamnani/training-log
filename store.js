(() => {
  const KEY = "training-log", ME = "data/users/me/";
  const GOOD = /^data\/users\/me\/(settings|lists\/(checkins|activities)\/[\w-]+)$/;
  let S = {}, works = true;
  const listeners = /* @__PURE__ */ new Set();
  const copy = (v) => JSON.parse(JSON.stringify(v));
  const read = () => {
    const raw = localStorage.getItem(KEY);
    try {
      S = raw ? JSON.parse(raw) : {};
    } catch (e) {
      localStorage.setItem(KEY + "-unreadable", raw);
      S = {};
    }
  };
  const write = () => localStorage.setItem(KEY, JSON.stringify(S));
  const fire = () => listeners.forEach((f) => f());
  const change = async (f) => {
    const before = copy(S);
    f();
    try {
      write();
    } catch (e) {
      S = before;
      throw e;
    }
    fire();
  };
  const listen = (g) => {
    listeners.add(g);
    setTimeout(g);
    return () => listeners.delete(g);
  };
  const doc = (p) => ({
    set: (v) => change(() => {
      S[p] = copy(v);
    }),
    delete: () => change(() => {
      delete S[p];
    }),
    onSnapshot: (f) => listen(() => f({ exists: p in S, data: () => S[p], metadata: { fromCache: false } }))
  });
  const collection = (p) => ({
    onSnapshot: (f) => listen(() => f({
      docs: Object.keys(S).filter((k) => k.startsWith(p + "/") && k.indexOf("/", p.length + 1) < 0).map((k) => ({ id: k.slice(p.length + 1), data: () => S[k] })),
      metadata: { fromCache: false }
    }))
  });
  try {
    localStorage.setItem(KEY + "-test", "1");
    localStorage.removeItem(KEY + "-test");
    read();
  } catch (e) {
    works = false;
  }
  addEventListener("storage", (e) => {
    if (e.key === KEY) {
      read();
      fire();
    }
  });
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {
  });
  window.claude = { use: async (n) => !works ? null : n === "user" ? { id: async () => "me" } : n === "db" ? { doc, collection } : null };
  window.LOG = {
    dump: () => copy(S),
    load: (data) => change(() => {
      const next = {};
      for (const k in data) if (GOOD.test(k) && data[k] && typeof data[k] === "object") next[k] = copy(data[k]);
      S = next;
    }),
    count: (data) => Object.keys(data || {}).filter((k) => GOOD.test(k) && k !== ME + "settings").length
  };
})();
