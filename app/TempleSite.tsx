"use client";
import { useState, useEffect, useRef, lazy, Suspense, FormEvent } from "react";
import {
  ArrowRight,
  Globe,
  ChevronDown,
  ShoppingBag,
  Box,
  X,
  Plus,
  Minus,
  MapPin,
  Menu,
  Check,
  Trash2,
  Navigation,
  Headphones,
  Volume2,
  ShoppingCart,
} from "lucide-react";
import History from "./story/History";
import { demo, goods } from "./catalog";
const Tour = lazy(() => import("./Tour"));
const empty = () => goods.map(() => 0);
const money = (n: number) => "RM " + n.toFixed(2);
const links = ["home", "about", "tour", "shop", "visit"];
function Cloud() {
  return (
    <svg
      viewBox="0 0 84 28"
      width="84"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 22h69c15 0 12-13 5-13-4 0-7 3-6 7 1 3 7 3 6-1M65 18c9-20-19-22-19-8 0 9 13 9 13 2 0-6-8-5-7 0M43 13c-6-10-19-4-17 3-5-4-9-1-9 2h26M31 14c1-3 5-3 6-1M56 26h17" />
    </svg>
  );
}
function Ambience({ zh }: { zh: boolean }) {
  const [on, set] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!on) return;
    const ctx = new AudioContext();
    audio.current = ctx;
    function bell() {
      let t = ctx.currentTime;
      const f = [220, 293.66, 329.63, 392, 440][Math.floor(Math.random() * 5)];
      [1, 2.003, 2.99, 4.19, 5.43].forEach((a, i) => {
        const osc = ctx.createOscillator(),
          gain = ctx.createGain();
        osc.frequency.value = f * a;
        osc.connect(gain);
        gain.connect(ctx.destination);
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.07 / (i + 1), t + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.00001, t + 9 / (i * 0.5 + 1));
        osc.start(t);
        osc.stop(t + 10);
      });
    }
    bell();
    const timer = setInterval(bell, 4000);
    return () => {
      clearInterval(timer);
      ctx.close();
      audio.current = null;
    };
  }, [on]);
  return (
    <button className="sound" onClick={() => set(!on)} aria-pressed={on}>
      {on ? <Volume2 /> : <Headphones />}
      {zh
        ? on
          ? "关闭钟声"
          : "聆听钟声"
        : on
          ? "Mute chimes"
          : "Listen to chimes"}
    </button>
  );
}
function Stepper({ n, change }: { n: number; change: (n: number) => void }) {
  return (
    <div className="step">
      <button aria-label="−" disabled={n <= 1} onClick={() => change(n - 1)}>
        <Minus size={15} />
      </button>
      <span>{n}</span>
      <button aria-label="+" disabled={n >= 20} onClick={() => change(n + 1)}>
        <Plus size={15} />
      </button>
    </div>
  );
}
export default function TempleSite({
  historyPage = false,
}: {
  historyPage?: boolean;
}) {
  const [firstStop, setFirstStop] = useState(0);
  const [zh, language] = useState(false),
    [pop, open] = useState(""),
    [cart, setCart] = useState(empty),
    [item, choose] = useState(0),
    [qty, amount] = useState(1),
    [active, mark] = useState("home"),
    [busy, pending] = useState(false),
    [err, error] = useState(""),
    [receipt, finish] = useState({ ref: "", total: 0 });
  const key = useRef(""),
    dlg = useRef<HTMLDialogElement>(null);
  const tr = (en: string, cn: string) => (zh ? cn : en),
    lang = zh ? 1 : 0;
  const labels = zh
    ? ["首页", "本宫缘起", "3D 导览", "结缘商店", "参访指南"]
    : ["Home", "Our Story", "3D Tour", "Temple Shop", "Visit Us"];
  const count = cart.reduce((a, b) => a + b, 0),
    total = cart.reduce((s, n, i) => s + n * goods[i].price, 0);
  const modal = ["product", "cart", "checkout", "done", "tour"].includes(pop);
  useEffect(() => {
    try {
      language(localStorage.getItem("qt-lang") === "zh");
      const c = JSON.parse(localStorage.getItem("qt-bag") || "null");
      if (
        Array.isArray(c) &&
        c.length === goods.length &&
        c.every((x) => Number.isInteger(x) && x >= 0 && x <= 20)
      )
        setCart(c);
    } catch {}
    if (historyPage) return;
    const scroll = () => {
      let id = "home";
      for (const l of ["shop", "about", "visit"])
        if (
          (document.getElementById(l)?.getBoundingClientRect().top ||
            Infinity) <
          window.innerHeight * 0.38
        )
          id = l;
      if (window.scrollY + window.innerHeight >= document.body.offsetHeight - 5)
        id = "visit";
      mark(id);
    };
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, [historyPage]);
  useEffect(() => {
    document.documentElement.lang = zh ? "zh-Hans" : "en";
  }, [zh]);
  useEffect(() => {
    if (!modal) return;
    const node = dlg.current!;
    node.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = "";
    };
  }, [modal]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !busy) open("");
    };
    window.addEventListener("keydown", close);
    if (dlg.current) dlg.current.scrollTop = 0;
    return () => window.removeEventListener("keydown", close);
  }, [pop, busy]);
  const save = (c: number[]) => {
    key.current = "";
    setCart(c);
    try {
      localStorage.setItem("qt-bag", JSON.stringify(c));
    } catch {}
  };
  const update = (i: number, n: number) =>
    save(cart.map((k, j) => (j === i ? n : k)));
  function tourFrom(stop: number) {
    setFirstStop(stop);
    open("tour");
  }
  function nav(id: string) {
    if (id === "tour") tourFrom(0);
    else if (historyPage) {
      open("");
      window.location.assign(id === "home" ? "/" : "/#" + id);
    } else {
      open("");
      document.getElementById(id)?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
  }
  function show(i: number) {
    choose(i);
    amount(1);
    open("product");
  }
  const current = goods[item];
  async function checkout(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    pending(true);
    error("");
    try {
      const data = new FormData(e.currentTarget);
      key.current ||= crypto.randomUUID();
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyer: data.get("buyer"),
          phone: data.get("phone"),
          qty: cart,
          id: key.current,
        }),
      });
      if (!res.ok) {
        error(
          res.status === 400
            ? tr("Check your name and phone number.", "请检查姓名和电话号码。")
            : tr(
                "Could not save your order. Please retry.",
                "未能保存订单，请重试。",
              ),
        );
        return;
      }
      finish(await res.json());
      save(empty());
      open("done");
    } catch {
      error(tr("Connection failed. Please retry.", "连接失败，请重试。"));
    } finally {
      pending(false);
    }
  }
  const brand = (
    <button className="brand" onClick={() => nav("home")}>
      <img src="/favicon.svg" alt="" />
      <span>
        巴罗齐天宫<small>Paloh Qi Tian Gong</small>
      </span>
    </button>
  );
  const buttons = links.map((id, i) =>
    id === "about" ? (
      <a
        key={id}
        href="/story"
        className={
          historyPage || active === id ? "storyNav active" : "storyNav"
        }
        aria-current={historyPage ? "page" : undefined}
      >
        {labels[i]}
      </a>
    ) : (
      <button
        key={id}
        className={!historyPage && id === active ? "active" : ""}
        onClick={() => nav(id)}
      >
        {labels[i]}
      </button>
    ),
  );
  const tourBtn = (
    <button className="btn red" onClick={() => nav("tour")}>
      <Box />
      {tr("Explore 3D Tour", "开启 3D 导览")}
    </button>
  );
  return (
    <>
      <header>
        <div className="bar wrap">
          {brand}
          <nav>{buttons}</nav>
          <div className="actions">
            <button
              className="lang"
              aria-expanded={pop === "language"}
              onClick={() => open(pop === "language" ? "" : "language")}
            >
              <Globe />
              {zh ? "中文" : "EN"}
              <ChevronDown size={15} />
            </button>
            <span className="pipe" />
            <button
              className="bag"
              aria-label={tr("Shopping cart", "购物车") + " " + count}
              onClick={() => open("cart")}
            >
              <ShoppingBag size={24} />
              <b>{count}</b>
            </button>
            <button
              className="burger"
              aria-label={tr("Menu", "菜单")}
              onClick={() => open(pop === "menu" ? "" : "menu")}
            >
              {pop === "menu" ? <X /> : <Menu />}
            </button>
          </div>
          {pop === "language" && (
            <div className="languages popup">
              {["English", "简体中文"].map((x, i) => (
                <button
                  key={i}
                  onClick={() => {
                    language(!!i);
                    open("");
                    try {
                      localStorage.setItem("qt-lang", i ? "zh" : "en");
                    } catch {}
                  }}
                >
                  {x}
                  {lang === i && <Check size={16} />}
                </button>
              ))}
            </div>
          )}
        </div>
        {pop === "menu" && <div className="mobileNav popup">{buttons}</div>}
      </header>
      {(pop === "menu" || pop === "language") && (
        <button
          aria-label="Close menu"
          className="veil"
          onClick={() => open("")}
        />
      )}
      {historyPage ? (
        <History zh={zh} tourFrom={tourFrom} />
      ) : (
        <main>
          <section id="home" className="hero">
            <div className="art" />
            <div className="wrap intro">
              <div className="welcome">
                <h1>
                  巴罗齐天宫
                  <span className="seal" aria-hidden="true">
                    平<br />安
                  </span>
                </h1>
                <div className="english">Paloh Qi Tian Gong</div>
                <div className="rule">
                  <i />
                  <span>◇</span>
                  <i />
                </div>
                <p>
                  {tr(
                    "A place of worship, tradition and community in the heart of Paloh, Johor.",
                    "坐落于柔佛州巴罗小镇，传承齐天大圣信仰，凝聚一方乡情。",
                  )}
                </p>
                <div className="ctas">
                  {tourBtn}
                  <button className="btn outline" onClick={() => nav("shop")}>
                    <ShoppingBag />
                    {labels[3]}
                  </button>
                </div>
              </div>
              <Ambience zh={zh} />
            </div>
          </section>
          <section id="shop" className="shop wrap">
            <div className="orn">
              <Cloud />
              <h2>{labels[3]}</h2>
              <Cloud />
            </div>
            <div className="products">
              {goods.map((g, i) => (
                <article key={i}>
                  <button className="product" onClick={() => show(i)}>
                    <span>
                      <img src={"/product" + i + ".webp"} alt={g.title[lang]} />
                    </span>
                    <strong>{g.title[lang]}</strong>
                    <em>{money(g.price)}</em>
                  </button>
                  <button
                    className="quick"
                    aria-label={
                      tr("Add to cart", "加入购物车") + " " + g.title[lang]
                    }
                    onClick={() => {
                      if (cart[i] < 20) update(i, cart[i] + 1);
                      open("cart");
                    }}
                  >
                    <ShoppingCart size={19} />
                  </button>
                </article>
              ))}
            </div>
            {demo && (
              <p className="note">
                {tr(
                  "Preview collection · Sample items and prices. Checkout is in test mode.",
                  "商品及价格仅供预览，结账功能目前为测试模式。",
                )}
              </p>
            )}
          </section>
          <section id="about">
            <div className="wrap story">
              <img
                loading="lazy"
                src="/sage.webp"
                alt={tr("An illustration of the Great Sage", "齐天大圣插画")}
              />
              <div>
                <small className="eyebrow">{tr("Our Story", "本宫缘起")}</small>
                <h2>{tr("The Great Sage of Paloh", "巴罗与齐天大圣")}</h2>
                <p>
                  {tr(
                    "In 1975, villagers in Paloh turned to Qi Tian Da Sheng, the Great Sage Equal to Heaven, for protection as workers cleared land for a rubber plantation. Local accounts trace the beginnings of Qi Tian Gong to a small shrine built in gratitude.",
                    "据巴罗地方史记载，1975 年，村民在开垦胶园时祈求齐天大圣庇佑。后来，乡亲为酬谢神恩而建了一座小庙，这就是齐天宫的起源。",
                  )}
                </p>
                <p>
                  {tr(
                    "The temple is known for a statue of the Great Sage that turns a full circle. Worshippers also honour Xuan Tian Shang Di and Nezha, the Third Prince.",
                    "如今，齐天宫以一尊可旋转三百六十度的齐天大圣神像闻名。宫内也供奉玄天上帝及哪吒三太子等神明。",
                  )}
                </p>
                <p className="source">
                  <a
                    href="https://mytown.newera.edu.my/巴罗/巴罗-宗教/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {tr(
                      "Local history · Chinese Villages and Towns in Malaysia",
                      "地方史料 · 一村一特色：马来西亚华人村镇",
                    )}
                  </a>
                </p>
                <a className="btn red" href="/story">
                  {tr("Read our full story", "细读本宫缘起")} <ArrowRight />
                </a>
              </div>
            </div>
          </section>
          <section className="wrap visit" id="visit">
            <div>
              <small className="eyebrow">{labels[4]}</small>
              <h2>{tr("Plan your visit", "参访指南")}</h2>
              <p className="address">
                <MapPin size={21} /> Jalan 33, Paloh, Johor, Malaysia
              </p>
              <a
                className="btn outline"
                href="https://www.waze.com/live-map/directions/?to=place.w.67633174.676331739.15667560"
                target="_blank"
                rel="noreferrer"
              >
                <Navigation />
                {tr("Open in Waze", "使用 Waze 导航")}
              </a>
            </div>
            <div>
              {[
                [
                  tr("When can I visit?", "何时可以到访？"),
                  tr(
                    "Opening hours have yet to be confirmed. Check the notices at the temple entrance for the day’s schedule.",
                    "开放时间尚待确认，请以宫前当日通告为准。",
                  ),
                ],
                [
                  tr("How should I prepare?", "参访时应注意什么？"),
                  tr(
                    "Dress modestly, silence your phone and leave space for worshippers. Ask before photographing shrines or ceremonies.",
                    "衣着端庄，手机调至静音，并为参拜者留出空间。拍摄神坛或仪式前请先征求同意。",
                  ),
                ],
                [
                  tr(
                    "Does the tour show the exact layout?",
                    "导览是否还原实景？",
                  ),
                  tr(
                    "The tour draws on temple photos and a video walk through the garden, pond and terrace. The roof, distances and layout are estimates. Select “Real view” to compare with the original images.",
                    "模型参考了宫内实景照片和庭园、锦鲤池及观景台的导览影片。屋顶、距离和布局为估算值。点击“查看实景”即可对照。",
                  ),
                ],
              ].map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <Plus />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
        </main>
      )}
      <footer>
        <div className="wrap">
          {brand}
          <span>© 2026 Paloh Qi Tian Gong</span>
        </div>
      </footer>
      {modal && (
        <dialog
          ref={dlg}
          className={pop}
          aria-label={pop}
          onCancel={(e) => {
            e.preventDefault();
            if (!busy) open("");
          }}
          onClick={(e) => {
            if (e.target === dlg.current && !busy) open("");
          }}
        >
          <div className="inside">
            <button
              className="close"
              disabled={busy}
              aria-label={tr("Close", "关闭")}
              onClick={() => open("")}
            >
              <X />
            </button>
            {pop === "tour" && (
              <Suspense
                fallback={
                  <div className="loading">
                    {tr("Opening the grounds…", "正在载入…")}
                  </div>
                }
              >
                <Tour zh={zh} firstStop={firstStop} />
              </Suspense>
            )}
            {pop === "product" && (
              <>
                <img
                  className="detail"
                  src={"/product" + item + ".webp"}
                  alt={current.title[lang]}
                />
                <div className="pad">
                  <h3>{current.title[lang]}</h3>
                  <em>{money(current.price)}</em>
                  <p>{current.description[lang]}</p>
                  <div className="buy">
                    <Stepper n={qty} change={amount} />
                    <button
                      className="btn red"
                      disabled={qty + cart[item] > 20}
                      onClick={() => {
                        update(item, qty + cart[item]);
                        open("cart");
                      }}
                    >
                      {tr("Add to cart", "加入购物车")}
                    </button>
                  </div>
                  {qty + cart[item] > 20 && (
                    <p>{tr("Limit of 20 per item.", "每款限购 20 件。")}</p>
                  )}
                  {demo && (
                    <small>
                      {tr(
                        "Sample item · Test checkout only",
                        "示例商品 · 仅供测试",
                      )}
                    </small>
                  )}
                </div>
              </>
            )}
            {(pop === "cart" || pop === "checkout") && (
              <div className="pad">
                <h3>
                  {pop === "cart"
                    ? tr("Your cart", "购物车")
                    : tr("Checkout", "结账")}
                </h3>
                {count === 0 ? (
                  <div className="empty">
                    <ShoppingBag size={46} />
                    <p>{tr("Your cart is empty.", "购物车为空。")}</p>
                    <button className="btn red" onClick={() => nav("shop")}>
                      {labels[3]}
                    </button>
                  </div>
                ) : (
                  <>
                    {cart.map(
                      (n, i) =>
                        n > 0 && (
                          <div key={i} className="row">
                            <img src={"/product" + i + ".webp"} alt="" />
                            <div>
                              {goods[i].title[lang]}
                              {pop === "cart" ? (
                                <Stepper n={n} change={(k) => update(i, k)} />
                              ) : (
                                <small> × {n}</small>
                              )}
                            </div>
                            <div>
                              {money(n * goods[i].price)}
                              {pop === "cart" && (
                                <button
                                  aria-label={
                                    tr("Remove", "移除") +
                                    " " +
                                    goods[i].title[lang]
                                  }
                                  onClick={() => update(i, 0)}
                                >
                                  <Trash2 size={17} />
                                </button>
                              )}
                            </div>
                          </div>
                        ),
                    )}
                    <div className="sum">
                      {tr("Total", "合计")}
                      <b>{money(total)}</b>
                    </div>
                    {demo && (
                      <p className="alert">
                        {tr(
                          "Test checkout only. No payment, reservation or collection will be made.",
                          "仅供测试，不会扣款或安排预订及取货。请使用示例资料。",
                        )}
                      </p>
                    )}
                    {pop === "cart" ? (
                      <>
                        <button
                          className="btn red full"
                          onClick={() => {
                            error("");
                            open("checkout");
                          }}
                        >
                          {tr("Checkout", "结账")}
                        </button>
                        <button className="plain" onClick={() => nav("shop")}>
                          {tr("Continue shopping", "继续选购")}
                        </button>
                      </>
                    ) : (
                      <form onSubmit={checkout}>
                        <p className="address">
                          <MapPin size={18} />
                          {tr(
                            "Temple pickup · Pay on collection",
                            "到宫自取 · 取货付款",
                          )}
                        </p>
                        <label>
                          {tr("Name", "姓名")}
                          <input
                            name="buyer"
                            autoComplete="off"
                            minLength={2}
                            maxLength={80}
                            required
                            defaultValue={demo ? "Lee Mei" : ""}
                          />
                        </label>
                        <label>
                          {tr("Phone number", "电话号码")}
                          <input
                            type="tel"
                            name="phone"
                            autoComplete="off"
                            minLength={7}
                            maxLength={24}
                            required
                            defaultValue={demo ? "0100000000" : ""}
                          />
                        </label>
                        {err && <p role="alert">{err}</p>}
                        <button className="btn red full" disabled={busy}>
                          {busy
                            ? "…"
                            : demo
                              ? tr("Place test order", "提交测试订单")
                              : tr("Request pickup", "提交自取订单")}
                        </button>
                        <button
                          type="button"
                          className="plain"
                          disabled={busy}
                          onClick={() => open("cart")}
                        >
                          {tr("Edit cart", "修改购物车")}
                        </button>
                      </form>
                    )}
                  </>
                )}
              </div>
            )}
            {pop === "done" && (
              <div className="pad empty">
                <Check size={48} />
                <h3>
                  {demo
                    ? tr("Test order saved", "测试订单已保存")
                    : tr("Pickup requested", "已提交自取申请")}
                </h3>
                <p>
                  {receipt.ref} · {money(receipt.total)}
                </p>
                <p>
                  {demo
                    ? tr(
                        "No payment was taken. This is a demo and no items will be prepared.",
                        "未收取任何款项。此为测试订单，不会安排备货。",
                      )
                    : tr(
                        "Please wait for confirmation before visiting.",
                        "请等候确认后再到宫取货。",
                      )}
                </p>
                <button className="btn red" onClick={() => open("")}>
                  {tr("Done", "完成")}
                </button>
              </div>
            )}
          </div>
        </dialog>
      )}
    </>
  );
}
