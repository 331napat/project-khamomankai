import { useState } from 'react';
import './App.css';

const MENU = [
  {
    id: 'tod',
    name: 'ข้าวมันไก่ทอด',
    desc: 'ไก่ทอดกรอบนอกนุ่มใน หอมกระเทียม เสิร์ฟพร้อมน้ำจิ้มสูตรร้าน',
    img: 'https://food.mthai.com/app/uploads/2017/11/Hainanese-chicken-rice.jpg',
  },
  {
    id: 'tom',
    name: 'ข้าวมันไก่ต้ม',
    desc: 'ไก่ต้มนุ่มฉ่ำ หนังเด้ง หุงข้าวด้วยน้ำมันไก่แท้',
    img: 'https://sp-ao.shortpixel.ai/client/to_webp,q_lossy,ret_img,w_1140,h_815/https://shopee.co.th/blog/wp-content/uploads/2020/10/%E0%B8%82%E0%B9%89%E0%B8%B2%E0%B8%A7%E0%B8%A1%E0%B8%B1%E0%B8%99%E0%B9%84%E0%B8%81%E0%B9%88-1140x815.jpg',
  },
  {
    id: 'teri',
    name: 'ข้าวมันไก่เทอริยากิ',
    desc: 'ไก่ย่างซอสเทอริยากิเข้มข้น หวานเค็มลงตัว',
    img: 'https://images.unsplash.com/photo-1636401870585-a8852371e84a?auto=format&fit=crop&w=800&q=80https://food.mthai.com/app/uploads/2019/03/Teriyaki-Chicken.jpg',
  },
  {
    id: 'saab',
    name: 'ข้าวมันไก่แซ่บ',
    desc: 'ไก่ฉีกคลุกน้ำจิ้มแซ่บ พริกสด สูตรเผ็ดจี๊ด',
    img: 'https://www.channelj.co.th/wp-content/uploads/2021/11/%E0%B8%82%E0%B9%89%E0%B8%B2%E0%B8%A7%E0%B8%A2%E0%B8%B3%E0%B9%84%E0%B8%81%E0%B9%88%E0%B9%81%E0%B8%8B%E0%B9%88%E0%B8%9A-4-2.jpg',
  },
];

const HERO_IMG =
  'https://images.unsplash.com/photo-1710256198508-41630f431e35?auto=format&fit=crop&w=1200&q=80';

const SIZE_PRICE = { ธรรมดา: 45, พิเศษ: 50 };

const NAV_ITEMS = [
  { key: 'home', label: 'หน้าแรก' },
  { key: 'menu', label: 'เมนู' },
  { key: 'promo', label: 'โปรโมชั่น' },
  { key: 'comment', label: 'ความคิดเห็น' },
];

/* ---------- header ---------- */
function Header({ page, setPage, cartCount }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">
          <div className="mark">
            <svg width="26" height="26" viewBox="0 0 48 48" fill="none">
              <path d="M10 24c0 7.7 6.3 14 14 14s14-6.3 14-14" stroke="#fdf6ec" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M8 24h32" stroke="#fdf6ec" strokeWidth="2.6" strokeLinecap="round" />
              <ellipse cx="24" cy="20" rx="9" ry="5" fill="#fdf6ec" />
              <path d="M18 10c-1 2 1 3 0 5M24 8c-1 2 1 3 0 5M30 10c-1 2 1 3 0 5" stroke="#fdf6ec" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <div className="name">ข้าวมันไก่</div>
            <div className="sub">เปิดจันทร์-ศุกร์ 06:00 – 13:00</div>
          </div>
        </div>
        <nav className="pill-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              className={page === item.key ? 'active' : ''}
              onClick={() => setPage(item.key)}
            >
              {item.label}
            </button>
          ))}
          <button className="cart-btn" onClick={() => setPage('payment')}>
            🛒 <span className="count" key={cartCount}>{cartCount}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

/* ---------- Home ---------- */
function HomePage({ setPage }) {
  return (
    <>
      <section className="hero">
        <div className="shell">
          <div className="hero-card">
            <div className="hero-text">
              <span className="eyebrow">✨ ต้มใหม่ทุกเช้า · ไก่บ้านแท้</span>
              <h1>
                ข้าวมันไก่ <span>หอมกรุ่น</span> ทุกจานที่เสิร์ฟ
              </h1>
              <p>เลือกเมนู เลือกไซซ์ กดเพิ่มตะกร้า แล้วจ่ายผ่าน QR หรือบัตรนักเรียนได้ในหน้าเดียว</p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button className="btn-primary" onClick={() => setPage('menu')}>
                  ดูเมนูทั้งหมด
                </button>
                <button className="btn-ghost" onClick={() => setPage('promo')}>
                  โปรโมชั่นวันนี้
                </button>
              </div>
            </div>
            <div className="hero-art">
              <img src={HERO_IMG} alt="ข้าวมันไก่ทอด จานร้อนๆ" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="promo-strip" onClick={() => setPage('promo')}>
            <div className="icon">🍲</div>
            <div>
              <h3>ฟรีน้ำซุป + ข้าวเติมได้ฟรี ทุกออเดอร์</h3>
              <p>ไม่มีขั้นต่ำ ไม่มีเงื่อนไข — แตะเพื่อดูรายละเอียด</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <span className="eyebrow">เมนูแนะนำ</span>
            <h2>สี่เมนูขายดีของร้าน</h2>
            <p>ทุกจานเลือกไซซ์ได้ ธรรมดา 45 บาท หรือพิเศษ 50 บาท</p>
          </div>
          <div className="menu-grid">
            {MENU.map((item) => (
              <div className="menu-card" key={item.id}>
                <div className="art">
                  <img src={item.img} alt={item.name} loading="lazy" />
                  <span className="price-tag">45–50 บาท</span>
                </div>
                <div className="body">
                  <h3>{item.name}</h3>
                  <p className="desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- Menu ---------- */
function MenuPage({ selections, setSelection, addToCart }) {
  const [flashId, setFlashId] = useState(null);

  const handleAdd = (item) => {
    const sel = selections[item.id];
    addToCart(item.id, item.name, sel.size, SIZE_PRICE[sel.size], sel.qty);
    setFlashId(item.id);
    setTimeout(() => setFlashId(null), 700);
  };

  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">เมนูของเรา</span>
          <h2>เลือกข้าวมันไก่ที่ใช่</h2>
          <p>ทุกจานเสิร์ฟพร้อมน้ำจิ้มสูตรเด็ด และน้ำซุปร้อนๆ</p>
        </div>

        <div className="menu-grid">
          {MENU.map((item) => {
            const sel = selections[item.id];
            return (
              <div className="menu-card" key={item.id}>
                <div className="art">
                  <img src={item.img} alt={item.name} loading="lazy" />
                  <span className="price-tag">45–50 บาท</span>
                </div>
                <div className="body">
                  <h3>{item.name}</h3>
                  <p className="desc">{item.desc}</p>

                  <div className="size-row">
                    {Object.keys(SIZE_PRICE).map((size) => (
                      <button
                        key={size}
                        className={`size-opt ${sel.size === size ? 'active' : ''}`}
                        onClick={() => setSelection(item.id, { ...sel, size })}
                      >
                        {size} · {SIZE_PRICE[size]}฿
                      </button>
                    ))}
                  </div>

                  <div className="qty-row">
                    <span className="qty-label">จำนวน</span>
                    <div className="stepper">
                      <button
                        onClick={() =>
                          setSelection(item.id, { ...sel, qty: Math.max(1, sel.qty - 1) })
                        }
                      >
                        −
                      </button>
                      <span className="n" key={sel.qty}>{sel.qty}</span>
                      <button
                        onClick={() =>
                          setSelection(item.id, { ...sel, qty: Math.min(20, sel.qty + 1) })
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className={`add-btn ${flashId === item.id ? 'flash' : ''}`}
                    onClick={() => handleAdd(item)}
                  >
                    {flashId === item.id ? 'เพิ่มแล้ว ✓' : 'เพิ่มลงตะกร้า'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Promo ---------- */
function PromoPage({ setPage }) {
  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">โปรโมชั่น</span>
          <h2>อิ่มคุ้มกว่าเดิม ทุกออเดอร์</h2>
          <p>สิทธิพิเศษที่ลูกค้าทุกคนได้รับ ไม่มีขั้นต่ำ ไม่มีเงื่อนไขซับซ้อน</p>
        </div>

        <div className="promo-grid">
          <div className="promo-card">
            <div className="badge">🍲</div>
            <h3>ฟรีน้ำซุป</h3>
            <p>สั่งข้าวมันไก่จานไหนก็ได้ รับน้ำซุปร้อนๆ กลมกล่อมฟรีทุกออเดอร์ ไม่ต้องขอเพิ่ม</p>
          </div>
          <div className="promo-card">
            <div className="badge">🍚</div>
            <h3>ข้าวเติมได้ฟรี</h3>
            <p>ทานไม่อิ่ม เติมข้าวได้ไม่จำกัด ไม่มีค่าใช้จ่ายเพิ่ม แค่บอกพนักงานหน้าร้าน</p>
          </div>
        </div>

        <div className="promo-note">
          <strong>สิทธิ์นี้ได้ทุกออเดอร์อัตโนมัติ</strong> ไม่ต้องกดรับสิทธิ์ ไม่ต้องสั่งครบขั้นต่ำ
          <br />
          <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => setPage('menu')}>
            ไปเลือกเมนู
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Comment ---------- */
function CommentPage({ comments, addComment }) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (!text.trim()) return;
    addComment(text.trim());
    setText('');
  };

  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">เสียงจากลูกค้า</span>
          <h2>อยากให้ร้านทำเมนูอะไรเพิ่ม?</h2>
          <p>ฝากคำแนะนำเมนูข้าวมันไก่ใหม่ หรือติชมได้เลย</p>
        </div>

        <div className="comment-box">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="เช่น อยากให้มีข้าวมันไก่ทอดกระเทียม หรือ เพิ่มไข่ต้มเป็นท็อปปิ้งได้ไหมคะ..."
          />
          <button onClick={handleSubmit}>ส่งความคิดเห็น</button>

          <div className="comment-list">
            {comments.map((c) => (
              <div className="comment-item" key={c.id}>
                💬 {c.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Payment ---------- */
function PaymentPage({
  cart,
  changeQty,
  removeItem,
  cartTotal,
  wantSoup,
  setWantSoup,
  wantRiceRefill,
  setWantRiceRefill,
  payMethod,
  setPayMethod,
  studentId,
  setStudentId,
  checkout,
  successMsg,
}) {
  const canCheckout =
    cart.length > 0 && payMethod && (payMethod !== 'card' || studentId.trim());

  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">ชำระเงิน</span>
          <h2>ตรวจสอบรายการและชำระเงิน</h2>
          <p>เลือกวิธีชำระเงินที่สะดวกสำหรับคุณ</p>
        </div>

        <div className="pay-page">
          <div className="pay-card">
            <h3>รายการสั่งซื้อ</h3>
            {cart.length === 0 ? (
              <div className="empty-cart">ตะกร้ายังว่างอยู่ 🥺 เลือกเมนูอร่อยๆ ได้ที่หน้า “เมนู”</div>
            ) : (
              <>
                {cart.map((c, idx) => (
                  <div className="cart-item" key={`${c.id}-${c.size}`}>
                    <div className="info">
                      {c.name}
                      <small>
                        ไซซ์{c.size} · {c.price} บาท/ที่
                      </small>
                    </div>
                    <div className="ctrl">
                      <button onClick={() => changeQty(idx, -1)}>−</button>
                      <span>{c.qty}</span>
                      <button onClick={() => changeQty(idx, 1)}>+</button>
                    </div>
                    <div className="price">{c.price * c.qty} บาท</div>
                    <button className="rm" onClick={() => removeItem(idx)}>
                      🗑
                    </button>
                  </div>
                ))}

                <div className="perk-row">
                  <input
                    type="checkbox"
                    checked={wantSoup}
                    onChange={(e) => setWantSoup(e.target.checked)}
                  />
                  🍲 ขอน้ำซุปฟรี — ฟรีทุกออเดอร์
                </div>
                <div className="perk-row">
                  <input
                    type="checkbox"
                    checked={wantRiceRefill}
                    onChange={(e) => setWantRiceRefill(e.target.checked)}
                  />
                  🍚 ขอเติมข้าวฟรี — อิ่มไม่อั้น
                </div>

                <div className="total-row">
                  <span>ยอดรวม</span>
                  <span>{cartTotal} บาท</span>
                </div>
              </>
            )}
          </div>

          <div className="pay-card">
            <h3>วิธีชำระเงิน</h3>

            <div
              className={`pay-opt ${payMethod === 'qr' ? 'active' : ''}`}
              onClick={() => setPayMethod('qr')}
            >
              <input type="radio" readOnly checked={payMethod === 'qr'} /> 📱 สแกน QR Code
            </div>
            <div
              className={`pay-opt ${payMethod === 'card' ? 'active' : ''}`}
              onClick={() => setPayMethod('card')}
            >
              <input type="radio" readOnly checked={payMethod === 'card'} /> 🎓 บัตรนักเรียน
            </div>

            {payMethod === 'qr' && (
              <div className="pay-detail">
                <div className="qr-box">
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=170x170&data=promptpay:khaomankai-order"
                    width="150"
                    height="150"
                    alt="QR Code สำหรับชำระเงิน"
                  />
                  <p>สแกนเพื่อชำระเงิน แล้วแจ้งพนักงานหน้าร้าน</p>
                </div>
              </div>
            )}

            {payMethod === 'card' && (
              <div className="pay-detail">
                <input
                  type="text"
                  placeholder="กรอกรหัสนักเรียน เช่น 12345"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                />
              </div>
            )}

            <button className="checkout-btn" disabled={!canCheckout} onClick={checkout}>
              ยืนยันสั่งซื้อ
            </button>

            {successMsg && <div className="success-msg">✅ {successMsg}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- App root ---------- */
export default function App() {
  const [page, setPage] = useState('home');

  const [selections, setSelections] = useState(
    MENU.reduce((acc, item) => {
      acc[item.id] = { size: 'ธรรมดา', qty: 1 };
      return acc;
    }, {})
  );

  const [cart, setCart] = useState([]);
  const [comments, setComments] = useState([]);
  const [wantSoup, setWantSoup] = useState(false);
  const [wantRiceRefill, setWantRiceRefill] = useState(false);
  const [payMethod, setPayMethod] = useState(null);
  const [studentId, setStudentId] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const setSelection = (id, value) => {
    setSelections((prev) => ({ ...prev, [id]: value }));
  };

  const addToCart = (id, name, size, price, qty) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.id === id && c.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { id, name, size, price, qty }];
    });
  };

  const changeQty = (idx, delta) => {
    setCart((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], qty: next[idx].qty + delta };
      return next.filter((c) => c.qty > 0);
    });
  };

  const removeItem = (idx) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const cartTotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);

  const addComment = (text) => {
    setComments((prev) => [{ id: Date.now(), text }, ...prev]);
  };

  const checkout = () => {
    if (cart.length === 0 || !payMethod) return;
    if (payMethod === 'card' && !studentId.trim()) return;

    const payText = payMethod === 'qr' ? 'QR Code' : `บัตรนักเรียน (รหัส ${studentId})`;
    const perks = [wantSoup && 'น้ำซุปฟรี', wantRiceRefill && 'เติมข้าวฟรี']
      .filter(Boolean)
      .join(' + ');
    setSuccessMsg(
      `สั่งซื้อสำเร็จ! ยอดรวม ${cartTotal} บาท ชำระผ่าน ${payText}${
        perks ? ` · รับสิทธิ์ ${perks}` : ''
      }`
    );
    setCart([]);
    setWantSoup(false);
    setWantRiceRefill(false);
    setPayMethod(null);
    setStudentId('');
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  return (
    <>
      <Header page={page} setPage={setPage} cartCount={cartCount} />

      <div key={page} className="page-transition">
        {page === 'home' && <HomePage setPage={setPage} />}
        {page === 'menu' && (
          <MenuPage selections={selections} setSelection={setSelection} addToCart={addToCart} />
        )}
        {page === 'promo' && <PromoPage setPage={setPage} />}
        {page === 'comment' && <CommentPage comments={comments} addComment={addComment} />}
        {page === 'payment' && (
          <PaymentPage
            cart={cart}
            changeQty={changeQty}
            removeItem={removeItem}
            cartTotal={cartTotal}
            wantSoup={wantSoup}
            setWantSoup={setWantSoup}
            wantRiceRefill={wantRiceRefill}
            setWantRiceRefill={setWantRiceRefill}
            payMethod={payMethod}
            setPayMethod={setPayMethod}
            studentId={studentId}
            setStudentId={setStudentId}
            checkout={checkout}
            successMsg={successMsg}
          />
        )}
      </div>

      <footer className="site-footer">© ข้าวมันไก่ — ทำด้วยใจ เสิร์ฟด้วยรัก 🐔</footer>
    </>
  );
}