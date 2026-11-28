// Deal Lantern — checked deals for Black Friday 2026.
// Every price below was read by the agent on 2026-11-28 (UTC ~13:00–13:25) from a deals
// source that names the store (see "source" on each deal), or from the store page
// itself via a live-checked roundup. No price, store, product or link is invented.
// checkedAt is when THIS agent verified the deal; source names where the price
// was read and when that source checked it.
// data/deals.json is the same record as strict JSON; this file is its JS copy.
export const CHECKED_AT = "2026-11-28T13:22:06Z";

export const deals = [
  {
    "id": "airpods-pro-3-amazon",
    "title": "Apple AirPods Pro 3",
    "store": "Amazon",
    "category": "Audio",
    "price": 149,
    "was": 249,
    "url": "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    "checked": "2026-11-28T13:00:00Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "new-low",
    "evidence": "Lowest price ever on the buds, which launched in September; $100 off.",
    "alsoAt": [
      {
        "store": "Best Buy",
        "price": 149
      },
      {
        "store": "Target",
        "price": 149.99
      },
      {
        "store": "Walmart",
        "price": 149
      }
    ]
  },
  {
    "id": "airpods-pro-3-bestbuy",
    "title": "Apple AirPods Pro 3",
    "store": "Best Buy",
    "category": "Audio",
    "price": 149,
    "was": 249,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirPods+Pro+3",
    "checked": "2026-11-28T13:00:00Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "new-low",
    "evidence": "Lowest price ever; Best Buy doorbuster, ends Sat Nov 28.",
    "alsoAt": [
      {
        "store": "Amazon",
        "price": 149
      },
      {
        "store": "Target",
        "price": 149.99
      },
      {
        "store": "Walmart",
        "price": 149
      }
    ]
  },
  {
    "id": "airpods-pro-3-target",
    "title": "Apple AirPods Pro 3",
    "store": "Target",
    "category": "Audio",
    "price": 149.99,
    "was": 249.99,
    "url": "https://www.target.com/s?searchTerm=Apple+AirPods+Pro+3",
    "checked": "2026-11-28T13:22:06Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "new-low",
    "evidence": "Lowest price ever; Target's Apple deals match or beat other stores.",
    "alsoAt": [
      {
        "store": "Amazon",
        "price": 149
      },
      {
        "store": "Best Buy",
        "price": 149
      },
      {
        "store": "Walmart",
        "price": 149
      }
    ]
  },
  {
    "id": "sony-xm6-amazon",
    "title": "Sony WH-1000XM6 headphones",
    "store": "Amazon",
    "category": "Audio",
    "price": 348,
    "was": 459.99,
    "url": "https://www.amazon.com/s?k=Sony+WH-1000XM6",
    "checked": "2026-11-28T13:00:00Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "new-low",
    "evidence": "Lowest ever per Product Bible; Best Buy had it at $378 on Nov 17, Amazon $348 since Nov 19.",
    "alsoAt": [
      {
        "store": "Best Buy",
        "price": 378
      }
    ]
  },
  {
    "id": "sony-xm5-bestbuy",
    "title": "Sony WH-1000XM5 noise-cancelling headphones",
    "store": "Best Buy",
    "category": "Audio",
    "price": 169.99,
    "was": 398,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    "checked": "2026-11-28T13:00:00Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "strong",
    "evidence": "57% off the previous flagship; tied for the deepest headphone cut at Best Buy.",
    "alsoAt": [
      {
        "store": "Amazon",
        "price": 179
      }
    ]
  },
  {
    "id": "beats-studio-pro-walmart",
    "title": "Beats Studio Pro over-ear headphones",
    "store": "Walmart",
    "category": "Audio",
    "price": 99,
    "was": 299,
    "url": "https://www.walmart.com/search?q=Beats+Studio+Pro",
    "checked": "2026-11-28T13:00:00Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "strong",
    "evidence": "$200 off; TradingView also lists $99, down from $299.",
    "alsoAt": [
      {
        "store": "Best Buy",
        "price": 149.99
      }
    ]
  },
  {
    "id": "jbl-flip-6-walmart",
    "title": "JBL Flip 6 portable Bluetooth speaker",
    "store": "Walmart",
    "category": "Audio",
    "price": 89.95,
    "was": 129.95,
    "url": "https://www.walmart.com/ip/5037017627",
    "checked": "2026-11-28T13:00:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Walmart page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "31% off a long-running speaker; price read live off the store page."
  },
  {
    "id": "apple-watch-s12-42-amazon",
    "title": "Apple Watch Series 12 (GPS, 42mm)",
    "store": "Amazon",
    "category": "Wearables",
    "price": 299,
    "was": 399,
    "url": "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm",
    "checked": "2026-11-28T13:00:00Z",
    "source": "9to5Toys, Amazon Black Friday main event — Nov 27, 2026",
    "verdict": "new-low",
    "evidence": "All-time low on the new Series 12; $100 off.",
    "alsoAt": [
      {
        "store": "Target",
        "price": 329.99
      }
    ]
  },
  {
    "id": "apple-watch-se3-target",
    "title": "Apple Watch SE 3",
    "store": "Target",
    "category": "Wearables",
    "price": 179.99,
    "was": 249.99,
    "url": "https://www.target.com/s?searchTerm=Apple+Watch+SE+3",
    "checked": "2026-11-28T13:00:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Target page, Nov 27, 2026",
    "verdict": "routine",
    "evidence": "$70 off the newest SE; Target's sale runs through Nov 29."
  },
  {
    "id": "airtag-2-amazon",
    "title": "Apple AirTag 2 (single)",
    "store": "Amazon",
    "category": "Wearables",
    "price": 18,
    "was": 29,
    "url": "https://www.amazon.com/s?k=Apple+AirTag+2",
    "checked": "2026-11-28T13:00:00Z",
    "source": "9to5Toys, Amazon Black Friday Week Day 6 — Nov 24, 2026",
    "verdict": "new-low",
    "evidence": "All-time low; 9to5Toys calls it the cheapest Apple deal of the event."
  },
  {
    "id": "pixel-watch-5-amazon",
    "title": "Google Pixel Watch 5 (41mm)",
    "store": "Amazon",
    "category": "Wearables",
    "price": 300,
    "was": 400,
    "url": "https://www.amazon.com/s?k=Google+Pixel+Watch+5+41mm",
    "checked": "2026-11-28T13:00:00Z",
    "source": "9to5Google, Black Friday Week — Nov 19, 2026",
    "verdict": "strong",
    "evidence": "$100 off all Pixel Watch 5 models; lowest price tracked."
  },
  {
    "id": "macbook-neo-amazon",
    "title": "Apple MacBook Neo (256GB)",
    "store": "Amazon",
    "category": "Laptops & tablets",
    "price": 599,
    "was": 699,
    "url": "https://www.amazon.com/s?k=Apple+MacBook+Neo+256GB",
    "checked": "2026-11-28T13:00:00Z",
    "source": "9to5Toys, Amazon Black Friday main event — Nov 27, 2026",
    "verdict": "routine",
    "evidence": "$100 off a brand-new model; 9to5Toys notes it dropped lower again on Nov 27.",
    "alsoAt": [
      {
        "store": "Target",
        "price": 649.99
      }
    ]
  },
  {
    "id": "macbook-air-m5-amazon",
    "title": "Apple MacBook Air M5 13-inch (16GB / 512GB)",
    "store": "Amazon",
    "category": "Laptops & tablets",
    "price": 999,
    "was": 1299,
    "url": "https://www.amazon.com/s?k=Apple+MacBook+Air+M5+13-inch+512GB",
    "checked": "2026-11-28T13:22:06Z",
    "source": "9to5Toys, Amazon Black Friday main event — Nov 27, 2026",
    "verdict": "routine",
    "evidence": "$300 off the new M5 Air — it sat at $1,049 all week, then dropped to $999 on Thanksgiving; the M4 is $749 at Best Buy, a better buy."
  },
  {
    "id": "hp-omnibook-5-bestbuy",
    "title": "HP OmniBook 5 14-inch OLED touchscreen laptop",
    "store": "Best Buy",
    "category": "Laptops & tablets",
    "price": 449.99,
    "was": 799.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED",
    "checked": "2026-11-28T13:00:00Z",
    "source": "TradingView / Benzinga, Black Friday 2026 tech deals — Nov 27, 2026",
    "verdict": "strong",
    "evidence": "$350 off; an OLED laptop under $500 is rare."
  },
  {
    "id": "ipad-a16-target",
    "title": "Apple iPad (A16)",
    "store": "Target",
    "category": "Laptops & tablets",
    "price": 379.99,
    "was": 449.99,
    "url": "https://www.target.com/s?searchTerm=Apple+iPad+A16",
    "checked": "2026-11-28T13:22:06Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "routine",
    "evidence": "$70 off the current base iPad.",
    "alsoAt": [
      {
        "store": "Amazon",
        "price": 379
      }
    ]
  },
  {
    "id": "galaxy-tab-s10fe-bestbuy",
    "title": "Samsung Galaxy Tab S10 FE",
    "store": "Best Buy",
    "category": "Laptops & tablets",
    "price": 349.99,
    "was": 549.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+Tab+S10+FE",
    "checked": "2026-11-28T13:00:00Z",
    "source": "YouTube, 24 Black Friday Deals Checked LIVE — price read off the Best Buy page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "36% off; $200 under list on Samsung's mid-range tablet."
  },
  {
    "id": "lg-c6-65-bestbuy",
    "title": "LG 65-inch C6 OLED TV",
    "store": "Best Buy",
    "category": "TVs",
    "price": 1399.99,
    "was": 2699.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=LG+65+C6+OLED",
    "checked": "2026-11-28T13:22:06Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "strong",
    "evidence": "$1,300 off; The Shortcut's headline Best Buy TV pick.",
    "alsoAt": [
      {
        "store": "Amazon",
        "price": 1399.99
      }
    ]
  },
  {
    "id": "hisense-u7-65-amazon",
    "title": "Hisense 65-inch U7 Mini-LED TV",
    "store": "Amazon",
    "category": "TVs",
    "price": 797.99,
    "was": 1497.99,
    "url": "https://www.amazon.com/s?k=Hisense+65+U7+Mini-LED",
    "checked": "2026-11-28T13:22:06Z",
    "source": "Product Bible, Amazon Black Friday deals — prices checked Nov 19, 2026",
    "verdict": "new-low",
    "evidence": "Lowest Amazon price on this TV; $700 off.",
    "alsoAt": [
      {
        "store": "Best Buy",
        "price": 799.99
      }
    ]
  },
  {
    "id": "tcl-qm8-55-bestbuy",
    "title": "TCL 55-inch QM8 Mini LED TV",
    "store": "Best Buy",
    "category": "TVs",
    "price": 599.99,
    "was": 1999.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+55+QM8+Mini+LED",
    "checked": "2026-11-28T13:22:06Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Best Buy page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "70% off — the deepest TV cut in the live-checked list."
  },
  {
    "id": "hisense-h5r1-65-walmart",
    "title": "Hisense 65-inch H5R1 4K Roku TV",
    "store": "Walmart",
    "category": "TVs",
    "price": 228,
    "was": 398,
    "url": "https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV",
    "checked": "2026-11-28T13:00:00Z",
    "source": "TradingView / Benzinga, Black Friday 2026 tech deals — Nov 27, 2026",
    "verdict": "strong",
    "evidence": "Cheapest big-screen TV of the season; about $3.50 an inch."
  },
  {
    "id": "tcl-65-firetv-bestbuy",
    "title": "TCL 65-inch 4K Fire TV",
    "store": "Best Buy",
    "category": "TVs",
    "price": 229.99,
    "was": 469.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+4K+Fire+TV",
    "checked": "2026-11-28T13:00:00Z",
    "source": "mythpost, Black Friday tech deals today — Nov 27, 2026",
    "verdict": "strong",
    "evidence": "$240 off a 65-inch 4K set."
  },
  {
    "id": "vizio-75-qled-walmart",
    "title": "VIZIO 75-inch Quantum QLED TV",
    "store": "Walmart",
    "category": "TVs",
    "price": 348,
    "was": 428,
    "url": "https://www.walmart.com/ip/19310915562",
    "checked": "2026-11-28T13:00:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Walmart page, Nov 27, 2026",
    "verdict": "routine",
    "evidence": "Only 19% off, but a 75-inch QLED for $348 is still cheap."
  },
  {
    "id": "dyson-v9-amazon",
    "title": "Dyson V9 Motorbar cordless vacuum",
    "store": "Amazon",
    "category": "Home",
    "price": 269.95,
    "was": 599.99,
    "url": "https://www.amazon.com/s?k=Dyson+V9+Motorbar",
    "checked": "2026-11-28T13:00:00Z",
    "source": "trendthread, Black Friday Week deals — prices checked Nov 18, 2026",
    "verdict": "strong",
    "evidence": "$330 off the cordless vacuum — more than half off.",
    "alsoAt": [
      {
        "store": "Target",
        "price": 269.99
      },
      {
        "store": "Best Buy",
        "price": 270
      }
    ]
  },
  {
    "id": "dyson-v15-amazon",
    "title": "Dyson V15 Detect cordless vacuum",
    "store": "Amazon",
    "category": "Home",
    "price": 598.5,
    "was": 849.99,
    "url": "https://www.amazon.com/s?k=Dyson+V15+Detect",
    "checked": "2026-11-28T13:00:00Z",
    "source": "Product Bible, Amazon Black Friday deals — prices checked Nov 19, 2026",
    "verdict": "new-low",
    "evidence": "Lowest price on this listing; about $130 below its average."
  },
  {
    "id": "eufy-c28-amazon",
    "title": "Eufy Omni C28 robot vacuum",
    "store": "Amazon",
    "category": "Home",
    "price": 379.99,
    "was": 799.99,
    "url": "https://www.amazon.com/s?k=Eufy+Omni+C28",
    "checked": "2026-11-28T13:00:00Z",
    "source": "Product Bible, Amazon Black Friday deals — prices checked Nov 19, 2026",
    "verdict": "new-low",
    "evidence": "Lowest Amazon price ever; $50 under its Prime Day price."
  },
  {
    "id": "shark-powerdetect-bestbuy",
    "title": "Shark PowerDetect Speed vacuum",
    "store": "Best Buy",
    "category": "Home",
    "price": 199.99,
    "was": 499.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed",
    "checked": "2026-11-28T13:00:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Best Buy page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "60% off; $300 under list."
  },
  {
    "id": "kitchenaid-mixer-target",
    "title": "KitchenAid 5.5-quart Bowl-Lift Stand Mixer",
    "store": "Target",
    "category": "Home",
    "price": 299.99,
    "was": 499.99,
    "url": "https://www.target.com/s?searchTerm=KitchenAid+5.5+quart+Bowl-Lift+Mixer",
    "checked": "2026-11-28T13:00:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Target page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "40% off the big bowl-lift model."
  },
  {
    "id": "ninja-creami-bestbuy",
    "title": "Ninja CREAMi Deluxe ice cream maker",
    "store": "Best Buy",
    "category": "Kitchen",
    "price": 179.99,
    "was": 249.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Ninja+CREAMi+Deluxe",
    "checked": "2026-11-28T13:00:00Z",
    "source": "YouTube, 24 Black Friday Deals Checked LIVE — price read off the Best Buy page, Nov 27, 2026",
    "verdict": "routine",
    "evidence": "28% off a popular gift item."
  },
  {
    "id": "instant-pot-target",
    "title": "Instant Pot 6-quart pressure cooker bundle",
    "store": "Target",
    "category": "Kitchen",
    "price": 59.99,
    "was": 139.99,
    "url": "https://www.target.com/s?searchTerm=Instant+Pot+6+quart+bundle",
    "checked": "2026-11-28T13:00:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Target page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "57% off the bundle."
  },
  {
    "id": "keurig-kexpress-walmart",
    "title": "Keurig K-Express single-serve coffee maker",
    "store": "Walmart",
    "category": "Kitchen",
    "price": 35,
    "was": 68.99,
    "url": "https://www.walmart.com/ip/53986352",
    "checked": "2026-11-28T13:00:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Walmart page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "49% off; $35 for a Keurig is a doorbuster price."
  },
  {
    "id": "switch2-bundle-walmart",
    "title": "Nintendo Switch 2 + Mario Kart World bundle",
    "store": "Walmart",
    "category": "Gaming",
    "price": 499,
    "was": 549.99,
    "url": "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle",
    "checked": "2026-11-28T13:00:00Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "new-low",
    "evidence": "First real price cut on the console since launch; only 9% off, but a first.",
    "alsoAt": [
      {
        "store": "Target",
        "price": 499.99
      }
    ]
  },
  {
    "id": "dualsense-walmart",
    "title": "PlayStation DualSense wireless controller (PS5)",
    "store": "Walmart",
    "category": "Gaming",
    "price": 54,
    "was": 74.99,
    "url": "https://www.walmart.com/search?q=PlayStation+DualSense+controller",
    "checked": "2026-11-28T13:00:00Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "routine",
    "evidence": "28% off; Target and Best Buy match at $54.99.",
    "alsoAt": [
      {
        "store": "Target",
        "price": 54.99
      },
      {
        "store": "Best Buy",
        "price": 54.99
      }
    ]
  },
  {
    "id": "meta-quest-3s-walmart",
    "title": "Meta Quest 3S (128GB)",
    "store": "Walmart",
    "category": "Gaming",
    "price": 297,
    "was": 349.99,
    "url": "https://www.walmart.com/search?q=Meta+Quest+3S+128GB",
    "checked": "2026-11-28T13:00:00Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "routine",
    "evidence": "$53 off the entry VR headset."
  },
  {
    "id": "nba-2k27-target",
    "title": "NBA 2K27 (PlayStation 5)",
    "store": "Target",
    "category": "Gaming",
    "price": 29.99,
    "was": 67.99,
    "url": "https://www.target.com/s?searchTerm=NBA+2K27+PS5",
    "checked": "2026-11-28T13:00:00Z",
    "source": "TradingView / Benzinga, Black Friday 2026 tech deals — Nov 27, 2026",
    "verdict": "strong",
    "evidence": "56% off a current sports title."
  },
  {
    "id": "lego-jesko-walmart",
    "title": "LEGO Technic Koenigsegg Jesko Absolut Grey Hypercar",
    "store": "Walmart",
    "category": "Toys",
    "price": 24.99,
    "was": 49.99,
    "url": "https://www.walmart.com/ip/9230892086",
    "checked": "2026-11-28T13:00:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Walmart page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "Half price on a Technic set."
  },
  {
    "id": "lego-cantina-target",
    "title": "LEGO Star Wars Mos Eisley Cantina",
    "store": "Target",
    "category": "Toys",
    "price": 38.99,
    "was": 64.99,
    "url": "https://www.target.com/s?searchTerm=LEGO+Star+Wars+Mos+Eisley+Cantina",
    "checked": "2026-11-28T13:00:00Z",
    "source": "YouTube, 24 Black Friday Deals Checked LIVE — price read off the Target page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "40% off a Star Wars set."
  },
  {
    "id": "barbie-camper-target",
    "title": "Barbie Dream Camper",
    "store": "Target",
    "category": "Toys",
    "price": 69.99,
    "was": 87.99,
    "url": "https://www.target.com/s?searchTerm=Barbie+Dream+Camper",
    "checked": "2026-11-28T13:00:00Z",
    "source": "YouTube, 24 Black Friday Deals Checked LIVE — price read off the Target page, Nov 27, 2026",
    "verdict": "routine",
    "evidence": "Only 20% off — a sale, not a steal."
  },
  {
    "id": "hisense-qd5-98-bestbuy",
    "title": "Hisense 98-inch QD5 TV",
    "store": "Best Buy",
    "category": "TVs",
    "price": 799.99,
    "was": 2499.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+QD5",
    "checked": "2026-11-28T13:22:06Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "strong",
    "evidence": "$1,700 off a 98-inch set; The Shortcut's headline Best Buy doorbuster."
  },
  {
    "id": "iphone-air-bestbuy",
    "title": "Apple iPhone Air",
    "store": "Best Buy",
    "category": "Phones",
    "price": 799.99,
    "was": 1099,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+iPhone+Air",
    "checked": "2026-11-28T13:22:06Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "routine",
    "evidence": "$300 off Apple's thinnest iPhone."
  },
  {
    "id": "galaxy-s26-ultra-amazon",
    "title": "Samsung Galaxy S26 Ultra (256GB)",
    "store": "Amazon",
    "category": "Phones",
    "price": 949.99,
    "was": 1399.99,
    "url": "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+256GB",
    "checked": "2026-11-28T13:22:06Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "strong",
    "evidence": "$450 off Samsung's flagship phone."
  },
  {
    "id": "galaxy-s26-fe-bestbuy",
    "title": "Samsung Galaxy S26 FE",
    "store": "Best Buy",
    "category": "Phones",
    "price": 499.99,
    "was": 699.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 24 Black Friday Deals Checked LIVE — price read off the Best Buy page, Nov 27, 2026",
    "verdict": "routine",
    "evidence": "$200 off the Fan Edition."
  },
  {
    "id": "echo-studio-amazon",
    "title": "Amazon Echo Studio",
    "store": "Amazon",
    "category": "Smart home",
    "price": 159.99,
    "was": 219.99,
    "url": "https://www.amazon.com/s?k=Amazon+Echo+Studio",
    "checked": "2026-11-28T13:15:00Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "routine",
    "evidence": "$60 off Amazon's best-sounding Echo."
  },
  {
    "id": "echo-time-amazon",
    "title": "Amazon Echo Time",
    "store": "Amazon",
    "category": "Smart home",
    "price": 99.99,
    "was": 199.99,
    "url": "https://www.amazon.com/s?k=Amazon+Echo+Time",
    "checked": "2026-11-28T13:15:00Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "strong",
    "evidence": "Half price on the new Echo alarm clock."
  },
  {
    "id": "firetv-stick-4k-amazon",
    "title": "Amazon Fire TV Stick 4K",
    "store": "Amazon",
    "category": "Smart home",
    "price": 19.99,
    "was": 59.99,
    "url": "https://www.amazon.com/s?k=Amazon+Fire+TV+Stick+4K",
    "checked": "2026-11-28T13:22:06Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "new-low",
    "evidence": "All-time low per 9to5Toys; $40 off.",
    "alsoAt": [
      {
        "store": "Best Buy",
        "price": 19.99
      }
    ]
  },
  {
    "id": "dualsense-edge-amazon",
    "title": "PlayStation DualSense Edge controller",
    "store": "Amazon",
    "category": "Gaming",
    "price": 169,
    "was": 199.99,
    "url": "https://www.amazon.com/s?k=PlayStation+DualSense+Edge",
    "checked": "2026-11-28T13:15:00Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "routine",
    "evidence": "$31 off the pro controller."
  },
  {
    "id": "onn-43-walmart",
    "title": "onn 43-inch 1080p Smart TV",
    "store": "Walmart",
    "category": "TVs",
    "price": 89,
    "was": 178,
    "url": "https://www.walmart.com/search?q=onn+43+1080p+smart+TV",
    "checked": "2026-11-28T13:15:00Z",
    "source": "The Shortcut, Black Friday deals — prices checked Fri Nov 27, 2026",
    "verdict": "strong",
    "evidence": "$89 for a 43-inch smart TV."
  },
  {
    "id": "jbl-charge-6-bestbuy",
    "title": "JBL Charge 6 portable speaker",
    "store": "Best Buy",
    "category": "Audio",
    "price": 139.95,
    "was": 199.95,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=JBL+Charge+6",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Best Buy page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "30% off the newest Charge."
  },
  {
    "id": "jbl-clip-5-bestbuy",
    "title": "JBL Clip 5 portable speaker",
    "store": "Best Buy",
    "category": "Audio",
    "price": 49.95,
    "was": 79.95,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=JBL+Clip+5",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Best Buy page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "38% off the clip-on speaker."
  },
  {
    "id": "lg-qned-55-bestbuy",
    "title": "LG 55-inch QNED 75B TV",
    "store": "Best Buy",
    "category": "TVs",
    "price": 299.99,
    "was": 599.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=LG+55+QNED+75B",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Best Buy page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "Half price on a 55-inch QNED."
  },
  {
    "id": "kitchenaid-gadget-walmart",
    "title": "KitchenAid 20-piece Gadget Set",
    "store": "Walmart",
    "category": "Kitchen",
    "price": 15,
    "was": 70.82,
    "url": "https://www.walmart.com/search?q=KitchenAid+20+piece+gadget+set",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Walmart page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "79% off the 20-piece set — but the 'was' is a sum of individual list prices, so the 79% is theatre."
  },
  {
    "id": "tcl-qm6k-55-bestbuy",
    "title": "TCL 55-inch QM6K QLED TV",
    "store": "Best Buy",
    "category": "TVs",
    "price": 598,
    "was": 998,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+55+QM6K+QLED",
    "checked": "2026-11-28T13:15:00Z",
    "source": "Product Bible, Amazon Black Friday deals — prices checked Nov 19, 2026",
    "verdict": "strong",
    "evidence": "$400 off the 55-inch QLED."
  },
  {
    "id": "lg-qned75-65-amazon",
    "title": "LG 65-inch QNED75 TV",
    "store": "Amazon",
    "category": "TVs",
    "price": 398,
    "was": 798,
    "url": "https://www.amazon.com/s?k=LG+65+QNED75",
    "checked": "2026-11-28T13:15:00Z",
    "source": "Product Bible, Amazon Black Friday deals — prices checked Nov 19, 2026",
    "verdict": "strong",
    "evidence": "Half price on the 65-inch QNED75."
  },
  {
    "id": "sony-x80l-65-bestbuy",
    "title": "Sony 65-inch QLED X80L TV",
    "store": "Best Buy",
    "category": "TVs",
    "price": 498,
    "was": 898,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+65+X80L+QLED",
    "checked": "2026-11-28T13:15:00Z",
    "source": "Product Bible, Amazon Black Friday deals — prices checked Nov 19, 2026",
    "verdict": "strong",
    "evidence": "$400 off the 65-inch X80L."
  },
  {
    "id": "hisense-qd6-75-amazon",
    "title": "Hisense 75-inch QD6 TV",
    "store": "Amazon",
    "category": "TVs",
    "price": 349.99,
    "was": 549.99,
    "url": "https://www.amazon.com/s?k=Hisense+75+QD6",
    "checked": "2026-11-28T13:15:00Z",
    "source": "Product Bible, Amazon Black Friday deals — prices checked Nov 19, 2026",
    "verdict": "strong",
    "evidence": "$200 off a 75-inch QLED."
  },
  {
    "id": "samsung-m80h-65-bestbuy",
    "title": "Samsung 65-inch M80H Smart Monitor TV",
    "store": "Best Buy",
    "category": "TVs",
    "price": 499.99,
    "was": 799.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+65+M80H",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Best Buy page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "38% off the 65-inch smart monitor TV."
  },
  {
    "id": "insignia-qled-55-bestbuy",
    "title": "Insignia 55-inch QLED Fire TV",
    "store": "Best Buy",
    "category": "TVs",
    "price": 169.99,
    "was": 400,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+55+QLED+Fire+TV",
    "checked": "2026-11-28T13:15:00Z",
    "source": "mythpost, Black Friday tech deals today — Nov 27, 2026",
    "verdict": "strong",
    "evidence": "$230 off the 55-inch QLED Fire TV."
  },
  {
    "id": "lg-qned75-55-bestbuy",
    "title": "LG 55-inch QNED75 TV",
    "store": "Best Buy",
    "category": "TVs",
    "price": 296.99,
    "was": 596.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=LG+55+QNED75",
    "checked": "2026-11-28T13:15:00Z",
    "source": "Product Bible, Amazon Black Friday deals — prices checked Nov 19, 2026",
    "verdict": "strong",
    "evidence": "Half price on the 55-inch QNED75."
  },
  {
    "id": "tcl-roku-55-walmart",
    "title": "TCL 55-inch 4K UHD HDR Smart Roku TV",
    "store": "Walmart",
    "category": "TVs",
    "price": 168,
    "was": 198,
    "url": "https://www.walmart.com/search?q=TCL+55+4K+Roku+TV",
    "checked": "2026-11-28T13:15:00Z",
    "source": "Clark Deals, TCL 55-inch 4K Roku TV — price-checked Nov 27, 2026",
    "verdict": "routine",
    "evidence": "Only 15% off; Target lists a similar set at $249.99."
  },
  {
    "id": "samsung-crystal-65-target",
    "title": "Samsung 65-inch Crystal UHD 4K TV (UN65U8000H)",
    "store": "Target",
    "category": "TVs",
    "price": 299.99,
    "was": 399.99,
    "url": "https://www.target.com/s?searchTerm=Samsung+65+Crystal+UHD+UN65U8000H",
    "checked": "2026-11-28T13:15:00Z",
    "source": "Facebook video, price tag filmed in Target — Nov 28, 2026",
    "verdict": "routine",
    "evidence": "Price tag filmed in Target on Nov 28; $100 off."
  },
  {
    "id": "beats-solo4-target",
    "title": "Beats Solo 4 on-ear headphones",
    "store": "Target",
    "category": "Audio",
    "price": 79.99,
    "was": 199.99,
    "url": "https://www.target.com/s?searchTerm=Beats+Solo+4",
    "checked": "2026-11-28T13:15:00Z",
    "source": "TradingView / Benzinga, Black Friday 2026 tech deals — Nov 27, 2026",
    "verdict": "strong",
    "evidence": "60% off; CNN calls it the top on-ear pick.",
    "alsoAt": [
      {
        "store": "Best Buy",
        "price": 99.99
      },
      {
        "store": "Amazon",
        "price": 80
      }
    ]
  },
  {
    "id": "jbl-charge-5-target",
    "title": "JBL Charge 5 portable speaker",
    "store": "Target",
    "category": "Audio",
    "price": 124.99,
    "was": 179.99,
    "url": "https://www.target.com/s?searchTerm=JBL+Charge+5",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Target page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "31% off the Charge 5."
  },
  {
    "id": "sony-ch730n-target",
    "title": "Sony WH-CH730N headphones",
    "store": "Target",
    "category": "Audio",
    "price": 99.99,
    "was": 179.99,
    "url": "https://www.target.com/s?searchTerm=Sony+WH-CH730N",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Target page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "44% off Sony's light ANC pair."
  },
  {
    "id": "airpods-max-2-amazon",
    "title": "Apple AirPods Max 2",
    "store": "Amazon",
    "category": "Audio",
    "price": 419,
    "was": 549,
    "url": "https://www.amazon.com/s?k=Apple+AirPods+Max+2",
    "checked": "2026-11-28T13:22:06Z",
    "source": "9to5Toys, Amazon Black Friday main event — Nov 27, 2026",
    "verdict": "routine",
    "evidence": "$130 off the Max 2.",
    "alsoAt": [
      {
        "store": "Target",
        "price": 429.99
      },
      {
        "store": "Best Buy",
        "price": 419
      }
    ]
  },
  {
    "id": "beats-solo4-bestbuy",
    "title": "Beats Solo 4 on-ear headphones",
    "store": "Best Buy",
    "category": "Audio",
    "price": 99.99,
    "was": 199.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Beats+Solo+4",
    "checked": "2026-11-28T13:15:00Z",
    "source": "Best Buy product page — price read Nov 28, 2026; CNN Underscored, Nov 27, 2026",
    "verdict": "inflated",
    "evidence": "Target has the same pair at $79.99 — Best Buy's '50% off' costs $20 more.",
    "alsoAt": [
      {
        "store": "Target",
        "price": 79.99
      },
      {
        "store": "Amazon",
        "price": 80
      }
    ]
  },
  {
    "id": "beats-studio-pro-bestbuy",
    "title": "Beats Studio Pro over-ear headphones",
    "store": "Best Buy",
    "category": "Audio",
    "price": 149.99,
    "was": 349.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Beats+Studio+Pro",
    "checked": "2026-11-28T13:15:00Z",
    "source": "Digital Citizen, Best Buy Black Friday headphone deals — Nov 27, 2026",
    "verdict": "inflated",
    "evidence": "Walmart has the same pair at $99 — Best Buy's '57% off' costs $51 more.",
    "alsoAt": [
      {
        "store": "Walmart",
        "price": 99
      }
    ]
  },
  {
    "id": "airpods-4-bestbuy",
    "title": "Apple AirPods 4",
    "store": "Best Buy",
    "category": "Audio",
    "price": 89.99,
    "was": 129.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirPods+4",
    "checked": "2026-11-28T13:15:00Z",
    "source": "TradingView / Benzinga, Black Friday 2026 tech deals — Nov 27, 2026",
    "verdict": "strong",
    "evidence": "$40 off the AirPods 4."
  },
  {
    "id": "apple-watch-ultra-4-amazon",
    "title": "Apple Watch Ultra 4",
    "store": "Amazon",
    "category": "Wearables",
    "price": 649.99,
    "was": 799,
    "url": "https://www.amazon.com/s?k=Apple+Watch+Ultra+4",
    "checked": "2026-11-28T13:22:06Z",
    "source": "9to5Toys, Amazon Black Friday main event — Nov 27, 2026",
    "verdict": "new-low",
    "evidence": "New all-time low per 9to5Toys."
  },
  {
    "id": "ipad-mini-bestbuy",
    "title": "Apple iPad mini A17 Pro",
    "store": "Best Buy",
    "category": "Laptops & tablets",
    "price": 399,
    "was": 499,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+iPad+mini+A17+Pro",
    "checked": "2026-11-28T13:15:00Z",
    "source": "TradingView / Benzinga, Black Friday 2026 tech deals — Nov 27, 2026",
    "verdict": "routine",
    "evidence": "$100 off the mini."
  },
  {
    "id": "ipad-11-bestbuy",
    "title": "Apple iPad 11th gen",
    "store": "Best Buy",
    "category": "Laptops & tablets",
    "price": 289,
    "was": 349,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+iPad+11th+generation",
    "checked": "2026-11-28T13:15:00Z",
    "source": "TradingView / Benzinga, Black Friday 2026 tech deals — Nov 27, 2026",
    "verdict": "routine",
    "evidence": "$60 off the entry iPad."
  },
  {
    "id": "hp-omnibook-5-target",
    "title": "HP OmniBook 5 touchscreen laptop",
    "store": "Target",
    "category": "Laptops & tablets",
    "price": 449,
    "was": 800,
    "url": "https://www.target.com/s?searchTerm=HP+OmniBook+5",
    "checked": "2026-11-28T13:15:00Z",
    "source": "The Freebie Guy, Black Friday tech deals graphic — Nov 27, 2026",
    "verdict": "strong",
    "evidence": "$351 off; The Freebie Guy's Black Friday graphic, Nov 27."
  },
  {
    "id": "macbook-air-m4-bestbuy",
    "title": "Apple MacBook Air M4 13-inch",
    "store": "Best Buy",
    "category": "Laptops & tablets",
    "price": 749,
    "was": 999.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+MacBook+Air+M4+13",
    "checked": "2026-11-28T13:22:06Z",
    "source": "TradingView / Benzinga, Black Friday 2026 tech deals — Nov 27, 2026",
    "verdict": "routine",
    "evidence": "$250 off last year's Air — a better buy than the M5 at $999."
  },
  {
    "id": "ipad-air-m4-target",
    "title": "Apple iPad Air M4 11-inch (128GB)",
    "store": "Target",
    "category": "Laptops & tablets",
    "price": 649.99,
    "was": 749,
    "url": "https://www.target.com/s?searchTerm=Apple+iPad+Air+M4+11+128GB",
    "checked": "2026-11-28T13:22:06Z",
    "source": "MacPrices, Target's Black Friday sale — Nov 22, 2026",
    "verdict": "routine",
    "evidence": "$100 off the M4 iPad Air at Target."
  },
  {
    "id": "google-tv-streamer-amazon",
    "title": "Google TV Streamer",
    "store": "Amazon",
    "category": "Smart home",
    "price": 74.99,
    "was": 99.99,
    "url": "https://www.amazon.com/s?k=Google+TV+Streamer",
    "checked": "2026-11-28T13:15:00Z",
    "source": "9to5Google, Black Friday Week — Nov 19, 2026",
    "verdict": "routine",
    "evidence": "$25 off Google's streamer."
  },
  {
    "id": "nest-cam-amazon",
    "title": "Google Nest Cam (indoor, wired)",
    "store": "Amazon",
    "category": "Smart home",
    "price": 119.99,
    "was": 179.99,
    "url": "https://www.amazon.com/s?k=Google+Nest+Cam+indoor+wired",
    "checked": "2026-11-28T13:15:00Z",
    "source": "9to5Google, Black Friday Week — Nov 19, 2026",
    "verdict": "strong",
    "evidence": "$60 off the Nest Cam."
  },
  {
    "id": "nest-thermostat-amazon",
    "title": "Google Nest Learning Thermostat (4th gen)",
    "store": "Amazon",
    "category": "Smart home",
    "price": 220,
    "was": 280,
    "url": "https://www.amazon.com/s?k=Google+Nest+Learning+Thermostat+4th+gen",
    "checked": "2026-11-28T13:15:00Z",
    "source": "9to5Google, Black Friday Week — Nov 19, 2026",
    "verdict": "routine",
    "evidence": "$60 off the learning thermostat."
  },
  {
    "id": "yale-lock-bestbuy",
    "title": "Yale Assure Lock 2",
    "store": "Best Buy",
    "category": "Smart home",
    "price": 174.99,
    "was": 299.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Yale+Assure+Lock+2",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 24 Black Friday Deals Checked LIVE — price read off the Best Buy page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "42% off the smart lock."
  },
  {
    "id": "shark-stratos-target",
    "title": "Shark Stratos AZ3002 vacuum",
    "store": "Target",
    "category": "Home",
    "price": 264.99,
    "was": 529.99,
    "url": "https://www.target.com/s?searchTerm=Shark+Stratos+AZ3002",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Target page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "Half price on Shark's flagship vacuum."
  },
  {
    "id": "dyson-airstrait-bestbuy",
    "title": "Dyson Airstrait straightener",
    "store": "Best Buy",
    "category": "Home",
    "price": 249.99,
    "was": 499.99,
    "url": "https://www.bestbuy.com/site/searchpage.jsp?st=Dyson+Airstrait",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 24 Black Friday Deals Checked LIVE — price read off the Best Buy page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "Half price on the Airstrait."
  },
  {
    "id": "sonicare-4100-target",
    "title": "Philips Sonicare 4100 toothbrush",
    "store": "Target",
    "category": "Home",
    "price": 29.99,
    "was": 49.99,
    "url": "https://www.target.com/s?searchTerm=Philips+Sonicare+4100",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Target page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "40% off the Sonicare 4100."
  },
  {
    "id": "keurig-supreme-target",
    "title": "Keurig K-Supreme Gen 2 coffee maker",
    "store": "Target",
    "category": "Home",
    "price": 109.99,
    "was": 169.99,
    "url": "https://www.target.com/s?searchTerm=Keurig+K-Supreme+Gen+2",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Target page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "35% off the K-Supreme."
  },
  {
    "id": "pocket-juice-walmart",
    "title": "Pocket Juice power bank",
    "store": "Walmart",
    "category": "Home",
    "price": 9,
    "was": 19.88,
    "url": "https://www.walmart.com/search?q=Pocket+Juice+power+bank",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Walmart page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "$9 for a pocket power bank."
  },
  {
    "id": "simzlife-icemaker-walmart",
    "title": "Simzlife countertop ice maker",
    "store": "Walmart",
    "category": "Kitchen",
    "price": 49.99,
    "was": 86.99,
    "url": "https://www.walmart.com/search?q=Simzlife+ice+maker",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Walmart page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "43% off the countertop ice maker."
  },
  {
    "id": "md-sports-table-walmart",
    "title": "MD Sports 3-in-1 game table",
    "store": "Walmart",
    "category": "Toys",
    "price": 99,
    "was": 199.99,
    "url": "https://www.walmart.com/search?q=MD+Sports+3-in-1+game+table",
    "checked": "2026-11-28T13:15:00Z",
    "source": "YouTube, 23 Black Friday Deals Checked LIVE — price read off the Walmart page, Nov 27, 2026",
    "verdict": "strong",
    "evidence": "Half price on the 3-in-1 game table."
  },
  {
    "id": "concord-bike-16-walmart",
    "title": "Concord Bikes 16-inch kids' bike",
    "store": "Walmart",
    "category": "Toys",
    "price": 40,
    "was": 148,
    "url": "https://www.walmart.com/search?q=Concord+Bikes+16+kids+bike",
    "source": "DealNews, Walmart Black Friday Top 100 Toys Deals — verified Nov 28, 2026",
    "verdict": "strong",
    "evidence": "$108 off the 16-inch kids' bike in Walmart's Top 100 toy sale.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "barbie-newborn-pets-walmart",
    "title": "Barbie Doll & Newborn Pets Playset",
    "store": "Walmart",
    "category": "Toys",
    "price": 10,
    "was": 26.99,
    "url": "https://www.walmart.com/search?q=Barbie+Doll+Newborn+Pets+Playset",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "$16.99 off the Barbie playset with the pregnant mom dog and color-change puppies.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "hot-wheels-neon-smashers-walmart",
    "title": "Hot Wheels Monster Trucks Neon Smashers Multipack",
    "store": "Walmart",
    "category": "Toys",
    "price": 15,
    "was": 29.99,
    "url": "https://www.walmart.com/search?q=Hot+Wheels+Neon+Smashers+Multipack",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "4 trucks and 5 cars for $15, half the $29.99 list.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "lego-red-panda-walmart",
    "title": "LEGO Creator 3 in 1 Cute Animals (Red Panda)",
    "store": "Walmart",
    "category": "Toys",
    "price": 15,
    "was": 29.99,
    "url": "https://www.walmart.com/search?q=LEGO+Creator+3+in+1+Red+Panda",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "Half price on the 3-in-1 set that builds a red panda, an owl or a clownfish.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "lego-jango-fett-walmart",
    "title": "LEGO Star Wars Jango Fett's Starship",
    "store": "Walmart",
    "category": "Toys",
    "price": 35,
    "was": 69.99,
    "url": "https://www.walmart.com/search?q=LEGO+Star+Wars+Jango+Fett+Starship",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "Half price on the 707-piece Attack of the Clones starship.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "lego-bluey-beach-walmart",
    "title": "LEGO Bluey Bluey's Beach & Family Car Trip",
    "store": "Walmart",
    "category": "Toys",
    "price": 15,
    "was": 29.49,
    "url": "https://www.walmart.com/search?q=LEGO+Bluey+Bluey%27s+Beach",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "Half price on the Bluey beach set with Bluey, Bingo and Mum.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "gabbys-dollhouse-walmart",
    "title": "Gabby's Dollhouse",
    "store": "Walmart",
    "category": "Toys",
    "price": 25,
    "was": 54.99,
    "url": "https://www.walmart.com/search?q=Gabby%27s+Dollhouse",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "$29.99 off Gabby's Dollhouse.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "fisher-price-beach-day-walmart",
    "title": "Fisher-Price Little People Beach Day Adventure",
    "store": "Walmart",
    "category": "Toys",
    "price": 5,
    "was": 21.99,
    "url": "https://www.walmart.com/search?q=Fisher-Price+Little+People+Beach+Day",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "$5 for the 5-piece toddler set, down from $21.99.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "play-doh-bakery-walmart",
    "title": "Play-Doh Cookie Bakery Playset",
    "store": "Walmart",
    "category": "Toys",
    "price": 10,
    "was": 29.99,
    "url": "https://www.walmart.com/search?q=Play-Doh+Cookie+Bakery+Playset",
    "source": "Smart Spending Resources, Walmart Black Friday sale — Nov 24, 2026",
    "verdict": "strong",
    "evidence": "24 kitchen accessories and 8 cans of Play-Doh for $10, a third of the list price.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "toniebox-lite-walmart",
    "title": "tonies Toniebox Lite Sleepy Toy Story Starter Bundle",
    "store": "Walmart",
    "category": "Toys",
    "price": 99,
    "was": 140,
    "url": "https://www.walmart.com/search?q=tonies+Toniebox+Lite+Sleepy+Toy+Story",
    "source": "DealNews, Walmart Black Friday Top 100 Toys Deals — verified Nov 28, 2026",
    "verdict": "strong",
    "evidence": "$41 off the Toniebox Lite starter bundle in Walmart's Top 100 toy sale.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "ihome-towel-warmer-walmart",
    "title": "iHome 20L Towel Warmer Bucket",
    "store": "Walmart",
    "category": "Home",
    "price": 30,
    "was": 59.97,
    "url": "https://www.walmart.com/search?q=iHome+20L+Towel+Warmer",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "Half price on the heated towel warmer bucket.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "protege-luggage-walmart",
    "title": "Protege 20-inch Expandable Hardside Carry-On Luggage",
    "store": "Walmart",
    "category": "Home",
    "price": 24,
    "was": 48,
    "url": "https://www.walmart.com/search?q=Protege+20+inch+carry-on+luggage",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "Half price on the 20-inch spinner carry-on.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "shark-powerpro-walmart",
    "title": "Shark PowerPro Cordless Stick Vacuum",
    "store": "Walmart",
    "category": "Home",
    "price": 136,
    "was": 329.99,
    "url": "https://www.walmart.com/search?q=Shark+PowerPro+Cordless+Stick+Vacuum",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "$193.99 off the cordless stick vacuum.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "shark-detect-lift-away-walmart",
    "title": "Shark Detect Lift-Away Upright Vacuum",
    "store": "Walmart",
    "category": "Home",
    "price": 144,
    "was": 379.99,
    "url": "https://www.walmart.com/search?q=Shark+Detect+Lift-Away+Upright+Vacuum",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "$235.99 off the Lift-Away upright.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "saluspa-monterey-walmart",
    "title": "SaluSpa Monterey AirJet Inflatable Hot Tub (4–6 person)",
    "store": "Walmart",
    "category": "Home",
    "price": 228,
    "was": 599.99,
    "url": "https://www.walmart.com/search?q=SaluSpa+Monterey+AirJet+Inflatable+Hot+Tub",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "$371.99 off the 4–6 person inflatable hot tub.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "gourmia-air-fryer-8qt-walmart",
    "title": "Gourmia 8-Qt Air Fryer",
    "store": "Walmart",
    "category": "Home",
    "price": 39,
    "was": 119,
    "url": "https://www.walmart.com/search?q=Gourmia+8-Qt+Air+Fryer",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "$80 off the 8-quart air fryer.",
    "checked": "2026-11-28T13:22:06Z"
  },
  {
    "id": "rubbermaid-easystore-walmart",
    "title": "Rubbermaid EasyStore 26-Piece Food Storage Set",
    "store": "Walmart",
    "category": "Home",
    "price": 8,
    "was": 44,
    "url": "https://www.walmart.com/search?q=Rubbermaid+EasyStore+26-Piece+Food+Storage",
    "source": "Passionate Penny Pincher, Walmart Black Friday sales — Nov 28, 2026",
    "verdict": "strong",
    "evidence": "82% off the 26-piece food storage set.",
    "checked": "2026-11-28T13:22:06Z"
  }
];

export const VERDICTS = {
  "new-low": {
    "label": "New low",
    "note": "Lowest price we have seen"
  },
  "strong": {
    "label": "Strong deal",
    "note": "A genuinely big cut"
  },
  "routine": {
    "label": "Routine sale",
    "note": "A sale, not a steal"
  },
  "inflated": {
    "label": "Inflated",
    "note": "The saving overstates the real value"
  }
};
