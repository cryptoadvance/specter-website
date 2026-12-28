import { useEffect, useRef, useState } from "react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import "./specter-2.css";

import heroImage from "@assets/specter2/hero-front-back.webp";
import tutorialPreview from "@assets/specter2/tutorial-preview.jpg";
import lunaticoinPhoto from "@assets/specter2/community/lunaticoin.jpg";
import bengweeksPhoto from "@assets/specter2/community/bengweeks.jpg";
import svrgntyPhoto from "@assets/specter2/community/svrgnty.jpg";
import sethzero1Photo from "@assets/specter2/community/sethzero1.jpg";
import clavastackPhoto from "@assets/specter2/community/clavastack.jpg";
import specterdiyVideoPhoto from "@assets/specter2/community/specterdiy-video.jpg";
import btcmachinist1Photo from "@assets/specter2/community/btcmachinist-1.jpg";
import btcmachinist2Photo from "@assets/specter2/community/btcmachinist-2.jpg";
import btcmachinist3Photo from "@assets/specter2/community/btcmachinist-3.jpg";
import btcmachinist4Photo from "@assets/specter2/community/btcmachinist-4.jpg";
import schnuartz1Photo from "@assets/specter2/community/schnuartz-1.jpg";
import schnuartz2Photo from "@assets/specter2/community/schnuartz-2.jpg";
import sandlabs21Photo from "@assets/specter2/community/sandlabs-21.jpg";
import specterdiySquadPhoto from "@assets/specter2/community/specterdiy-squad.jpg";

const TUTORIAL_ID = "kTVC1R7nEdc";
const FLASHER_URL = "https://sandman21vs.github.io/specter-diy/";
const KIT_URL = "https://clavastack.com/products/esp32-p4-builder-set";

interface Shop {
  label: string;
  href: string;
}

const parts: { id: string; name: string; note: string; shops: Shop[] }[] = [
  {
    id: "01",
    name: "Mainboard with 4.3 inch touchscreen",
    note: "Waveshare ESP32-P4-WIFI6-Touch-LCD-4.3, 480 × 800. ClavaStack also sells it with Wi-Fi disabled in hardware (no camera included). Waveshare's version ending in -C comes with the camera.",
    shops: [
      { label: "ClavaStack (€50)", href: "https://clavastack.com/products/waveshare-esp32-p4-touch-lcd-4-3" },
      { label: "Waveshare", href: "https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-4.3.htm" },
      { label: "RobotShop EU", href: "https://eu.robotshop.com/products/waveshare-esp32-p4-43-touch-display-development-board-480800-5-point-touch-wi-fi-6-bluetooth-5-no-camera" },
      { label: "Amazon", href: "https://www.amazon.com/dp/B0GQQDZ6DQ" },
      { label: "AliExpress", href: "https://www.aliexpress.us/item/3256811580779722.html" },
    ],
  },
  {
    id: "02",
    name: "Camera module (OV5647)",
    note: "Reads QR codes. Easiest is a board and camera bundle. It connects to the MIPI-CSI port.",
    shops: [
      { label: "Waveshare 4.3-C (with camera)", href: "https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-4.3.htm" },
      { label: "OpenELAB (bundle)", href: "https://openelab.io/products/waveshare-esp32-p4-wifi6-4" },
      { label: "Amazon (bundle)", href: "https://www.amazon.com/dp/B0GQ9Y2T3Y" },
      { label: "Amazon (bundle 2)", href: "https://www.amazon.com/dp/B0GRVQ7DRP" },
      { label: "In the Builder Kit", href: "https://clavastack.com/products/esp32-p4-builder-set" },
    ],
  },
  {
    id: "03",
    name: "NFC reader",
    note: "For smartcards. Sandman's alpha works with a PN532 V3 module (their pick for smartcards, switches set to I2C) and with the M5Stack RFID 2 (WS1850S). Do not buy an RC522: it cannot power a smartcard. ClavaStack sells a solderless NFC module for Specter 2, on its own and in the Builder Kit.",
    shops: [
      { label: "ClavaStack: solderless NFC chip (€15)", href: "https://clavastack.com/products/nfc-chip-esp32-p4" },
      { label: "ClavaStack: in the Builder Kit", href: "https://clavastack.com/products/esp32-p4-builder-set" },
      { label: "BerryBase: PN532 V3", href: "https://www.berrybase.de/pn532-nfc-und-rfid-modul-uart-i2c-spi-inkl.-karte-dongle" },
      { label: "M5Stack", href: "https://shop.m5stack.com/products/rfid-unit-2-ws1850s" },
      { label: "BerryBase: RFID 2", href: "https://www.berrybase.at/en/m5stack-rfid2-einheit-ws1850s" },
      { label: "Eckstein", href: "https://eckstein-shop.de/M5Stack-RFID-Unit-2-WS1850S-EN" },
      { label: "RobotShop EU", href: "https://eu.robotshop.com/products/m5stack-rfid-unit-2-ws1850s" },
      { label: "TinyTronics", href: "https://www.tinytronics.nl/en/platforms-and-systems/m5stack/unit/m5stack-rfid2-unit-ws1850s" },
      { label: "OpenELAB", href: "https://openelab.io/products/m5stack-rfid2-unit" },
      { label: "Botland", href: "https://botland.store/unit-modules-communication-modules/20524-rfid-reader-2-ws1850s-unit-extension-module-for-m5stack-development-modules-6972934173485.html" },
      { label: "Anodas", href: "https://www.anodas.lt/en/rfid-reader-2-ws1850s-unit-extension-module-for-m5stack-development-modules" },
      { label: "Galaxus", href: "https://www.galaxus.ch/en/s1/product/m5stack-rfid-2-unit-ws1850s-development-boards-kits-24083751" },
    ],
  },
  {
    id: "04",
    name: "Smartcards (JavaCard)",
    note: "Specter's JavaCard applets are tested on the NXP J3H145. For NFC you need the dual interface (contact + contactless) version. Blank cards still need the applet.",
    shops: [
      { label: "ClavaStack", href: "https://clavastack.com/products/smartcard" },
      { label: "Cryptoguide J3H145", href: "https://cryptoguide.tips/product/j3h145-javacard-smartcard-full-size/" },
      { label: "Smartcard Focus J3H145", href: "https://www.smartcardfocus.com/shop/ilp/id~879/nxp-j3h145-dual-interface-java-card-144k/p/index.shtml" },
    ],
  },
  {
    id: "05",
    name: "Smartcard reader (Smartcard Hat)",
    note: "Optional contact reader by Crypto Guide that plugs onto the board's pin header and has its own USB-C power input. Sandman's alpha firmware drives it on hat version V1.0.9; older hats need a two-wire rework.",
    shops: [
      { label: "Cryptoguide: Smartcard Hat for ESP32-P4", href: "https://cryptoguide.tips/product/smartcard-hat-for-esp32-p4-with-usb-c-input-power/" },
    ],
  },
  {
    id: "06",
    name: "Battery (3.7 V Li-ion)",
    note: "ClavaStack's cell is made for Specter 2 and matches the ClavaStack cases. The printed cases expect other sizes: pick yours, with a 1.25 mm 2-pin plug, and check its polarity against the board before you plug it in.",
    shops: [
      { label: "ClavaStack: 1,500 mAh for Specter 2 (€17)", href: "https://clavastack.com/products/akku-esp32-p4-1500mah" },
      { label: "503450, 1000 mAh (for the Kern case)", href: "https://www.aliexpress.us/item/2251832681008950.html" },
      { label: "602030, 300 mAh (for Sandman's case)", href: "https://www.aliexpress.us/item/3256812183200783.html" },
    ],
  },
  {
    id: "07",
    name: "Case",
    note: "Ready-made cases. Both ClavaStack cases can be ordered with a matching 1,500 mAh battery. To print one yourself, see the free 3D files below.",
    shops: [
      { label: "ClavaStack: plastic (€35)", href: "https://clavastack.com/products/plastikgehaeuse-esp32-p4" },
      { label: "ClavaStack: metal (€65)", href: "https://clavastack.com/products/specter-2-basic-metal-case" },
      { label: "XPS: CNC aluminium (€71.95)", href: "https://xpsmn.com/products/cnc-machined-aluminum-case-for-waveshare-esp32-p4-4-3-touchscreen" },
    ],
  },
  {
    id: "08",
    name: "microSD card",
    note: "Optional. Any small card works.",
    shops: [
      { label: "ClavaStack", href: "https://clavastack.com/products/sd-karte" },
      { label: "Bitcoin Brabant: SanDisk 8 GB industrial", href: "https://bitcoinbrabant.com/product/sandisk-8-industrial-grade-micro-sd-card/" },
      { label: "Bitcoin Brabant: QVision 32 GB industrial", href: "https://bitcoinbrabant.com/product/qvision-32-industrial-grade-micro-sd-card/" },
    ],
  },
];

// Free 3D files by other people.
const printFiles = [
  {
    maker: "Sandman",
    text: "For the 4.3\" board, a 602030 battery and the M5Stack RFID 2. Made for Specter DIY, Kern and SeedSigner.",
    where: "Printables",
    href: "https://www.printables.com/model/1828647-waveshare-esp32-p4-43-hardware-wallet-case-kern-sp",
  },
  {
    maker: "odudex (Kern)",
    text: "The Kern project's enclosure for the same 4.3\" board and a 503450 battery. MIT licensed, STL and 3MF.",
    where: "GitHub",
    href: "https://github.com/odudex/P4Enclosures/tree/HEAD/wave_43",
  },
  {
    maker: "Printer Go Brrr",
    text: "Simple case with integrated buttons for the same 4.3\" board.",
    where: "Printables",
    href: "https://www.printables.com/model/1863387-waveshare-esp32-p4-wifi6-43inch-case",
  },
];

// Posts from the community, newest first. Captions are our own words. The photos are
// copies kept in this repo, so that visitors' browsers do not contact X, and link to
// the original post.
const communityPosts = [
  {
    id: "2134272778261971161",
    images: [lunaticoinPhoto],
    author: "lunaticoin",
    date: "19 Dec 2026",
    text: "The ESP32-P4 board that SeedSigner, Specter and Kern use or will use, next to Alby's Goldfish. (Spanish)",
  },
  {
    id: "2132308149751197945",
    images: [bengweeksPhoto],
    author: "BenGWeeks",
    date: "14 Dec 2026",
    text: "Next on the print list.",
  },
  {
    id: "2131452668992254128",
    images: [svrgntyPhoto],
    author: "svrgnty",
    date: "11 Dec 2026",
    text: "The ESP32-P4 trifecta: SeedSigner, Kern and Specter side by side.",
  },
  {
    id: "2126791552307769596",
    images: [sethzero1Photo],
    author: "SethZero1",
    date: "28 Nov 2026",
    text: "Printed the case by Printer Go Brrr for the ESP32-P4 and says it fits perfectly.",
  },
  {
    id: "2126320577430315221",
    images: [clavastackPhoto],
    author: "ClavaStack",
    date: "27 Nov 2026",
    text: "The ESP32-P4 Builder Set launches: everything for a DIY Specter 2, no soldering needed.",
  },
  {
    id: "2122706513848414345",
    images: [specterdiyVideoPhoto],
    video: true,
    author: "SpecterDIY",
    date: "17 Nov 2026",
    text: "Video: SandLabs' experimental prototype encrypts a seed phrase to a smartcard, over NFC or a card reader.",
  },
  {
    id: "2117779630073479217",
    images: [btcmachinist1Photo, btcmachinist2Photo, btcmachinist3Photo, btcmachinist4Photo],
    author: "BTCMachinist",
    date: "4 Nov 2026",
    text: "Progress on a CNC billet aluminium case for the 4.3 inch board.",
  },
  {
    id: "2114369992569377253",
    images: [schnuartz1Photo, schnuartz2Photo],
    author: "Schnuartz",
    date: "25 Oct 2026",
    text: "An experimental Specter DIY port spotted at the Lugano Plan B conference, signing testnet transactions.",
  },
  {
    id: "2108651072688636129",
    images: [sandlabs21Photo],
    author: "SandLabs_21",
    date: "9 Oct 2026",
    text: "Adapting the Specter DIY hardware to the ESP32-P4.",
  },
  {
    id: "2103784681397440797",
    images: [specterdiySquadPhoto],
    author: "SpecterDIY",
    date: "26 Sep 2026",
    text: "DIY hardware wallet squad spotted in the Kern DIY Bitcoin group.",
  },
];

const external = { target: "_blank", rel: "noopener noreferrer" };

// The same EmailOctopus form as in the footer of the rest of specter.solutions.
// It only loads after a click, so the page contacts no third parties up front.
function NewsletterSignup() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loadForm, setLoadForm] = useState(false);

  useEffect(() => {
    if (!loadForm || !containerRef.current) return;

    const container = containerRef.current;
    if (container.querySelector(".emailoctopus-form")) return;

    const script = document.createElement("script");
    script.src = "https://eomail6.com/form/c51600a0-81ab-11f0-b46e-69c761b60369.js";
    script.async = true;
    script.setAttribute("data-form", "c51600a0-81ab-11f0-b46e-69c761b60369");
    container.appendChild(script);

    return () => {
      container.replaceChildren();
    };
  }, [loadForm]);

  return (
    <>
      {!loadForm && (
        <button
          type="button"
          className="s2-btn s2-btn-solid w-full max-w-xl text-lg md:text-xl py-5"
          onClick={() => setLoadForm(true)}
        >
          Sign up for the Specter 2 newsletter
        </button>
      )}
      <div ref={containerRef} className="max-w-md mx-auto text-left" />
    </>
  );
}

function Tutorial() {
  // The preview picture is a copy kept in this repo and there is no embedded player,
  // so nothing is loaded from YouTube. Only a click leads there.
  return (
    <a
      className="s2-box group relative flex aspect-video overflow-hidden items-center justify-center p-4 text-center"
      href={`https://www.youtube.com/watch?v=${TUTORIAL_ID}`}
      {...external}
    >
      <img
        src={tutorialPreview}
        alt=""
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover blur-[3px] scale-105 opacity-60"
      />
      <span className="relative z-10 s2-btn s2-btn-solid">▶ Watch on YouTube</span>
      {/* At the bottom, so that it does not sit on the lettering of the picture. */}
      <span className="absolute inset-x-0 bottom-0 px-4 pt-8 pb-3 bg-gradient-to-t from-[#04070b] to-transparent">
        <span className="block text-sm sm:text-lg font-bold">
          Build the Specter 2: Full DIY Tutorial (ESP32-P4)
        </span>
        <span className="block text-xs text-gray-300">Opens YouTube</span>
      </span>
    </a>
  );
}

function PostCard({ post, copy }: { post: (typeof communityPosts)[number]; copy?: boolean }) {
  const many = post.images.length > 1;

  return (
    <li className={copy ? "s2-marquee-copy" : undefined} aria-hidden={copy || undefined}>
      <a
        className="s2-box flex flex-col h-full"
        draggable={false}
        href={`https://x.com/${post.author}/status/${post.id}`}
        tabIndex={copy ? -1 : undefined}
        {...external}
      >
        <span className="block px-4 py-3 text-sm text-specter-primary">
          @{post.author} · {post.date} ↗
        </span>
        <span className="relative block aspect-[4/3]">
          {/* Absolute, so that large photos cannot stretch the card. */}
          <span className={`absolute inset-0 grid gap-0.5 ${many ? "grid-cols-2" : "grid-cols-1"} ${post.images.length > 2 ? "grid-rows-2" : "grid-rows-1"}`}>
            {post.images.map((src) => (
              <img
                key={src}
                src={src}
                alt={`Photo from @${post.author}'s post`}
                draggable={false}
                className="w-full h-full min-h-0 object-cover"
              />
            ))}
          </span>
          {post.video && (
            <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <span className="s2-btn s2-btn-solid">▶ Video on X</span>
            </span>
          )}
        </span>
        <span className="block px-4 py-3 text-sm text-gray-300 leading-relaxed">{post.text}</span>
      </a>
    </li>
  );
}

const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The list is rendered twice. Keeping the position within half a set of the middle
// leaves room to move both ways, and jumping by one whole set cannot be seen.
function wrapPosition(el: HTMLElement, x: number) {
  if (prefersStill()) return x;
  const set = el.scrollWidth / 2;
  if (x < set * 0.5) return x + set;
  if (x >= set * 1.5) return x - set;
  return x;
}

// Scrolls by itself. It can also be dragged with the mouse, swiped, or moved with the
// arrows, and it waits while the pointer or keyboard focus is on it.
function CommunityPosts() {
  const scroller = useRef<HTMLDivElement>(null);
  const hold = useRef({ hover: false, focus: false, until: 0 });
  const drag = useRef<{ x: number; left: number } | null>(null);

  useEffect(() => {
    const el = scroller.current;
    if (!el || prefersStill()) return;
    let frame = 0;
    let last = performance.now();
    let position = el.scrollWidth / 2;
    el.scrollLeft = position;

    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 100);
      last = now;
      const { hover, focus, until } = hold.current;
      if (!hover && !focus && !drag.current && now > until) {
        if (Math.abs(el.scrollLeft - position) > 2) position = el.scrollLeft; // moved by hand
        position = wrapPosition(el, position + elapsed * 0.045);
        el.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const step = (direction: 1 | -1) => {
    const el = scroller.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    hold.current.until = performance.now() + 4000;
    const distance = direction * (card.offsetWidth + 16);
    const target = el.scrollLeft + distance;
    el.scrollLeft += wrapPosition(el, target) - target; // make room before moving
    el.scrollBy({ left: distance, behavior: "smooth" });
  };

  const endDrag = () => {
    drag.current = null;
    const el = scroller.current;
    // The click that ends a drag arrives first, so it can still see the mark.
    window.setTimeout(() => el && delete el.dataset.dragged, 0);
  };

  return (
    <div>
      <div
        ref={scroller}
        className="s2-marquee"
        onScroll={(e) => {
          const el = e.currentTarget;
          const x = wrapPosition(el, el.scrollLeft);
          if (x !== el.scrollLeft) el.scrollLeft = x;
        }}
        onPointerEnter={(e) => (hold.current.hover = e.pointerType === "mouse")}
        onPointerLeave={() => (hold.current.hover = false)}
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && e.button === 0) {
            drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
          }
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          if (!(e.buttons & 1)) return endDrag();
          const el = e.currentTarget;
          const moved = e.clientX - drag.current.x;
          if (!el.dataset.dragged) {
            if (Math.abs(moved) < 6) return; // still a click
            el.dataset.dragged = "true";
            el.setPointerCapture(e.pointerId);
          }
          el.scrollLeft = wrapPosition(el, drag.current.left - moved);
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onTouchStart={() => (hold.current.until = Infinity)}
        onTouchEnd={() => (hold.current.until = performance.now() + 4000)}
        onFocus={(e) => (hold.current.focus = e.target.matches(":focus-visible"))}
        onBlur={() => (hold.current.focus = false)}
      >
        <ul className="s2-marquee-track">
          {communityPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
          {communityPosts.map((post) => (
            <PostCard key={`copy-${post.id}`} post={post} copy />
          ))}
        </ul>
      </div>
      <div className="flex justify-end gap-3 mt-4">
        <button type="button" className="s2-btn s2-btn-small" onClick={() => step(-1)} aria-label="Previous posts">←</button>
        <button type="button" className="s2-btn s2-btn-small" onClick={() => step(1)} aria-label="Next posts">→</button>
      </div>
    </div>
  );
}

// On this page every link that leads away opens in a new tab, header and footer
// included. Jump marks like #build stay here.
function useLinksInNewTab() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href]");
      const href = link?.getAttribute("href");
      if (!link || !href || href.startsWith("#") || href.startsWith("mailto:")) return;
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      event.stopPropagation();
      if (link.closest("[data-dragged]")) return;
      window.open((link as HTMLAnchorElement).href, "_blank", "noopener,noreferrer");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
}

export default function Specter2() {
  useLinksInNewTab();

  return (
    <Layout className="bg-specter-dark text-white min-h-screen">
      <SEO
        title="Specter 2 Prototype"
        description="Specter 2 is an early ESP32-P4 prototype of the next Specter DIY. Parts, shops, cases, build tutorial and an experimental alpha firmware. Not for real funds."
        path="/specter-2"
      />

      <main className="s2">
        {/* Hero */}
        <div className="s2-wrap grid lg:grid-cols-[1.15fr_1fr] gap-8 items-center py-12 md:py-20">
          <div>
            <p className="s2-kicker">$ specter --device 2 --status</p>
            <h1 className="s2-title mb-6">
              Specter 2<br />
              Prototype
              <span className="s2-cursor" aria-hidden="true" />
            </h1>
            <p className="s2-lead">
              This is where Specter DIY is heading: an ESP32-P4 board, a 4.3" touchscreen, a camera and smartcards.
              It is not finished. We are still working on it. If you like to solder, flash and break things, you can
              already build one and play with it.
            </p>

            <dl className="s2-box p-4 mb-8 text-sm grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
              <dt className="text-gray-400">stage</dt>
              <dd>in development</dd>
              <dt className="text-gray-400">hardware</dt>
              <dd>parts and cases available</dd>
              <dt className="text-gray-400">firmware</dt>
              <dd>unofficial alpha, no official release yet</dd>
              <dt className="text-gray-400">real_funds</dt>
              <dd className="text-specter-coral font-bold">false // never</dd>
            </dl>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <a className="s2-btn s2-btn-solid" href="#newsletter">
                Notify me when it's ready
              </a>
              <a className="s2-btn" href="#build">Build one</a>
              <a className="s2-btn s2-btn-coral" href="#alpha">Try the alpha</a>
            </div>
          </div>

          <img
            src={heroImage}
            alt="Specter 2 in a black case: back with camera and front with the home screen"
            width={1068}
            height={911}
            className="s2-hero-img w-full h-auto max-w-lg mx-auto"
          />
        </div>

        {/* Warning */}
        <div role="note" className="bg-specter-dark">
          <div className="s2-hazard" aria-hidden="true" />
          <p className="s2-wrap py-5 text-center font-bold text-specter-coral text-lg md:text-2xl">
            !! DO NOT PUT REAL COINS ON THIS PROTOTYPE !!
            <span className="block text-sm md:text-base font-normal text-gray-300 mt-2">
              It is for showing and playing around only. Use testnet and throwaway seeds, never your real seed.
            </span>
          </p>
          <div className="s2-hazard" aria-hidden="true" />
        </div>

        <div className="s2-wrap">
          <section className="py-16" aria-labelledby="community">
            <p className="s2-kicker">// grep -r "esp32-p4" community/</p>
            <h2 id="community" className="s2-h2">Seen on X</h2>
            <p className="s2-lead">What people are building and showing with the ESP32-P4.</p>
            <CommunityPosts />
          </section>

          {/* Tutorial */}
          <section id="build" className="s2-section">
            <p className="s2-kicker">// man specter2</p>
            <h2 className="s2-h2">Build tutorial</h2>
            <p className="s2-lead">
              Schnuartz walks through parts, camera, battery, NFC reader, testing and closing the case. The video
              shows an early firmware version.
            </p>
            <div className="max-w-3xl">
              <Tutorial />
            </div>
          </section>

          {/* Parts */}
          <section className="s2-section" aria-labelledby="parts">
            <p className="s2-kicker">// cat BOM.txt</p>
            <h2 id="parts" className="s2-h2">Parts you can buy now</h2>
            <p className="s2-lead">
              Pick the parts you need. Prices and stock as seen in December 2026, check them in
              the shop. ClavaStack is run by Schnuartz, who made the tutorial.
            </p>

            <ul className="space-y-3">
              {parts.map((part) => (
                <li key={part.id} className="s2-box p-5">
                  <h3 className="font-bold mb-1">
                    <span className="text-specter-primary mr-2">[{part.id}]</span>
                    {part.name}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed mb-2">{part.note}</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                    {part.shops.map((shop) => (
                      <a key={shop.label} className="s2-link" href={shop.href} {...external}>
                        {shop.label} ↗
                      </a>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* Cases to print */}
          <section className="s2-section" aria-labelledby="cases">
            <p className="s2-kicker">// ls ./cases</p>
            <h2 id="cases" className="s2-h2">Print a case for free</h2>
            <p className="s2-lead">3D files by community members. Check which battery and parts each one expects.</p>
            <ul className="s2-box divide-y divide-white/10">
              {printFiles.map((file) => (
                <li key={file.maker} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                  <span className="font-bold sm:w-40 shrink-0">{file.maker}</span>
                  <span className="text-sm text-gray-300 grow">{file.text}</span>
                  <a className="s2-link text-sm shrink-0" href={file.href} {...external}>{file.where} ↗</a>
                </li>
              ))}
            </ul>
          </section>

          {/* Alpha firmware */}
          <section id="alpha" className="s2-section">
            <p className="s2-kicker">// ./flash --experimental</p>
            <h2 className="s2-h2">Alpha firmware</h2>
            <div className="s2-box p-6 md:p-8" style={{ borderColor: "#ff7a7a" }}>
              <p className="text-specter-coral font-bold text-xl mb-4">
                NOT FOR REAL COINS. NOT FOR REAL COINS.
              </p>
              <ul className="text-sm text-gray-300 space-y-2 mb-6 leading-relaxed">
                <li>&gt; An unofficial community port by Sandman, not a Specter release.</li>
                <li>&gt; Never audited and not reviewed by the Specter DIY project.</li>
                <li>&gt; Secure boot and flash encryption are not enabled.</li>
                <li>&gt; Flashing wipes everything stored on the device.</li>
                <li>&gt; No warranty, no support. Testnet and throwaway keys only.</li>
              </ul>
              <p className="text-sm mb-6 leading-relaxed">
                Flash from desktop Chrome, Edge or Brave through the board's USB-C port labelled "UART".
              </p>
              <a className="s2-btn s2-btn-coral" href={FLASHER_URL} {...external}>
                I understand, open the alpha flasher ↗
              </a>
            </div>
          </section>

          {/* All-in-one kit, deliberately after the single parts */}
          <section className="s2-section" aria-label="Builder Kit">
            <div className="s2-box p-5">
              <p className="s2-kicker">EVERYTHING IN ONE BOX</p>
              <h3 className="font-bold mb-1">ESP32-P4 Builder Kit · €180</h3>
              <p className="text-sm text-gray-300 leading-relaxed mb-2">
                Board, camera, NFC module, 2 smartcards, 1,500 mAh battery, speaker, plastic case (black or orange)
                and USB-C cable. Comes without firmware: you flash it yourself. Limited availability; the optional
                Smartcard HAT is sold out.
              </p>
              <p className="text-sm">
                <a className="s2-link" href={KIT_URL} {...external}>
                  ClavaStack: get the kit ↗
                </a>
              </p>
            </div>
          </section>

          {/* Newsletter */}
          <section className="s2-section" aria-labelledby="newsletter">
            <div className="s2-box p-8 md:p-14 text-center">
              <p className="s2-kicker">// tail -f releases.log</p>
              <h2 id="newsletter" className="s2-h2">Get told when it's really ready</h2>
              <p className="s2-lead mx-auto">
                Updates on development, production and availability of Specter 2, from the Specter newsletter.
              </p>
              <NewsletterSignup />
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}
