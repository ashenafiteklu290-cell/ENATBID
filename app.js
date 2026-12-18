// ===== enatbid shared code =====
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, query, where, orderBy, onSnapshot, addDoc, setDoc, doc, getDoc, getDocs, updateDoc, deleteDoc, writeBatch, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCQIe2Mx_ps1-QxmTJ06wQcPji7Vpu7lkU",
  authDomain: "enatbid.firebaseapp.com",
  projectId: "enatbid",
  storageBucket: "enatbid.firebasestorage.app",
  messagingSenderId: "754133637116",
  appId: "1:754133637116:web:93024542fd2cd958c54479"
};
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile,
  collection, query, where, orderBy, onSnapshot, addDoc, setDoc, doc, getDoc, getDocs, updateDoc, deleteDoc, writeBatch, serverTimestamp };

// ===== Language (en / am) =====
const T = {
  en:{home:"Home",draws:"Draws",mybids:"My Bids",profile:"Profile",signin:"Sign in",signup:"Create account",signout:"Sign out",
    hero1:"The lowest unique bid wins.",hero2:"Pay a small bid fee, pick your number. If nobody else picked it and it is the lowest, you win — and pay only that amount.",
    start:"Start bidding",seedraws:"See draws",ladder:"How a draw ends",dup:"duplicate",lowest:"lowest unique",
    how:"How it works",s1:"Pick a draw",s1d:"Choose a prize you want.",s2:"Pay the bid fee",s2d:"Only the fee is paid upfront.",s3:"Enter your amount",s3d:"Any number in the draw's range.",s4:"Lowest unique wins",s4d:"Winner pays that exact amount.",
    live:"Open draws",fee:"Bid fee",ends:"Ends",bid:"Place bid",closed:"Closed",open:"Open",won:"Winner",lost:"Not won",
    email:"Email",pass:"Password",name:"Full name",phone:"Phone",welcome:"Welcome back",wsub:"Sign in to place bids.",csub:"Create your account to start.",
    amount:"Your bid amount (Birr)",confirm:"Pay fee & place bid",cancel:"Cancel",nodraws:"No open draws right now.",nobids:"You have not placed any bids yet.",
    placed:"Bid placed.",needlogin:"Please sign in first.",range:"Allowed range",mybid:"Your bid",status:"Status",pending:"Waiting for result",
    err:"Something went wrong. Check your details and try again.",invalid:"Enter a whole number inside the allowed range.",
    foot:"enatbid — Ethiopia's lowest unique bid platform."},
  am:{home:"መነሻ",draws:"ጨረታዎች",mybids:"የእኔ ጨረታዎች",profile:"መገለጫ",signin:"ግባ",signup:"መለያ ፍጠር",signout:"ውጣ",
    hero1:"ዝቅተኛው ልዩ ዋጋ ያሸንፋል።",hero2:"አነስተኛ የጨረታ ክፍያ ይክፈሉ፣ ቁጥርዎን ይምረጡ። ሌላ ማንም ካልመረጠው እና ዝቅተኛ ከሆነ ያሸንፋሉ — የሚከፍሉትም ያንኑ መጠን ብቻ ነው።",
    start:"ጨረታ ጀምር",seedraws:"ጨረታዎችን እይ",ladder:"ጨረታ እንዴት ይጠናቀቃል",dup:"ተደጋግሟል",lowest:"ዝቅተኛ ልዩ",
    how:"እንዴት ይሰራል",s1:"ጨረታ ይምረጡ",s1d:"የሚፈልጉትን ሽልማት ይምረጡ።",s2:"የጨረታ ክፍያ ይክፈሉ",s2d:"አስቀድሞ የሚከፈለው ክፍያው ብቻ ነው።",s3:"መጠንዎን ያስገቡ",s3d:"በጨረታው ክልል ውስጥ ያለ ማንኛውም ቁጥር።",s4:"ዝቅተኛ ልዩ ያሸንፋል",s4d:"አሸናፊው ያንኑ መጠን ይከፍላል።",
    live:"ክፍት ጨረታዎች",fee:"የጨረታ ክፍያ",ends:"ያበቃል",bid:"ጨረታ አስገባ",closed:"ተዘግቷል",open:"ክፍት",won:"አሸናፊ",lost:"አላሸነፉም",
    email:"ኢሜይል",pass:"የይለፍ ቃል",name:"ሙሉ ስም",phone:"ስልክ",welcome:"እንኳን ደህና መጡ",wsub:"ጨረታ ለማስገባት ይግቡ።",csub:"ለመጀመር መለያ ይፍጠሩ።",
    amount:"የጨረታ መጠንዎ (ብር)",confirm:"ክፍያ ከፍለህ አስገባ",cancel:"ተው",nodraws:"አሁን ክፍት ጨረታ የለም።",nobids:"እስካሁን ምንም ጨረታ አላስገቡም።",
    placed:"ጨረታዎ ገብቷል።",needlogin:"እባክዎ መጀመሪያ ይግቡ።",range:"የተፈቀደ ክልል",mybid:"ጨረታዎ",status:"ሁኔታ",pending:"ውጤት በመጠበቅ ላይ",
    err:"ችግር ተፈጥሯል። መረጃዎን አረጋግጠው እንደገና ይሞክሩ።",invalid:"በተፈቀደው ክልል ውስጥ ሙሉ ቁጥር ያስገቡ።",
    foot:"enatbid — የኢትዮጵያ ዝቅተኛ ልዩ ዋጋ ጨረታ።"}
};
let lang = localStorage.getItem("lang") || "am";
export const t = k => (T[lang] && T[lang][k]) || k;
export const getLang = () => lang;
export function applyLang(){
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  const b = document.getElementById("langBtn"); if (b) b.textContent = lang === "am" ? "EN" : "አማ";
}
export function initLang(onChange){
  applyLang();
  const b = document.getElementById("langBtn");
  if (b) b.onclick = () => { lang = lang === "am" ? "en" : "am"; localStorage.setItem("lang", lang); applyLang(); onChange && onChange(); };
}
export const title = d => (lang === "am" ? d.titleAm : d.titleEn) || d.titleEn || d.titleAm || "";
export const birr = n => new Intl.NumberFormat("en-US").format(n) + " ETB";
export function timeLeft(ms){
  const s = Math.max(0, Math.floor((ms - Date.now())/1000));
  const d = Math.floor(s/86400), h = Math.floor(s%86400/3600), m = Math.floor(s%3600/60), x = s%60;
  const p = n => String(n).padStart(2,"0");
  return (d ? d + "d " : "") + p(h) + ":" + p(m) + ":" + p(x);
}
setInterval(() => document.querySelectorAll("[data-end]").forEach(e => e.textContent = timeLeft(+e.dataset.end)), 1000);

export function drawCard(d, btnHtml){
  const open = d.status === "open" && d.endsAt > Date.now();
  return `<article class="card">
    <div class="ico">${d.icon || "🎁"}</div>
    <h3>${title(d)}</h3>
    <div class="prize">${birr(d.prize)}</div>
    <div class="meta"><span>${t("fee")}: ${birr(d.fee)}</span><span class="badge ${open?"open":""}">${open?t("open"):t("closed")}</span></div>
    <div class="meta"><span>${t("ends")}: ${open?`<b data-end="${d.endsAt}">${timeLeft(d.endsAt)}</b>`:"—"}</span><span>${d.minBid}–${d.maxBid}</span></div>
    ${open && btnHtml ? btnHtml : ""}
  </article>`;
}
export function watchOpenDraws(cb){
  return onSnapshot(query(collection(db,"draws"), where("status","==","open")), s =>
    cb(s.docs.map(x => ({id:x.id, ...x.data()}))));
}

// ===== Admin icon: shown only to admins =====
onAuthStateChanged(auth, async u => {
  const old = document.getElementById("adminIcon"); if (old) old.remove();
  if (!u) return;
  try {
    const s = await getDoc(doc(db, "admins", u.uid));
    if (!s.exists()) return;
    const a = document.createElement("a");
    a.id = "adminIcon"; a.href = "admin.html"; a.title = "Admin"; a.textContent = "⚙";
    document.body.appendChild(a);
  } catch (e) {}
});
