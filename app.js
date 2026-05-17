

    const products = [

      {
        id: 1, name: "iPhone 15", price: 1200, category: "phones",
        img: "https://supercells.co.za/wp-content/uploads/2024/01/iphone-15-256gb-all-colors.jpg",
        desc: "Latest Apple smartphone with powerful performance and camera.",
        specs: { Display: "6.1 OLED", Camera: "48MP", Battery: "3500mAh" }
      },

      {
        id: 2, name: "Samsung S23", price: 900, category: "phones",
        img: "https://megapixel.by/wp-content/uploads/2023/06/samsung-galaxy-s23-plus.webp",
        desc: "Premium Samsung phone with AMOLED display.",
        specs: { Display: "6.2 AMOLED", Camera: "50MP", Battery: "3900mAh" }
      },

      {
        id: 3, name: "Google Pixel", price: 800, category: "phones",
        img: "https://i.ebayimg.com/images/g/rbUAAeSw9qtpEpXY/s-l1600.webp",
        desc: "Google phone with best AI camera.",
        specs: { Camera: "AI Camera", OS: "Android", Battery: "4200mAh" }
      },
      {
        id: 4, name: "Xiaomi 13", price: 700, category: "phones",
        img: "https://itc.ua/wp-content/uploads/2022/12/gsmarena_001.jpg",
        desc: "Affordable flagship smartphone with great performance.",
        specs: {
          Brand: "Xiaomi",
          Display: "AMOLED",
          Battery: "4500mAh"
        }
      },

      {
        id: 7, name: "Sony Xperia", price: 850, category: "phones",
        img: "https://sota.store/image/cache/catalog/Sony/sony-xperia-1-vii-01-1600x1600.webp",
        desc: "Premium Sony smartphone with high quality display.",
        specs: {
          Brand: "Sony",
          Display: "OLED",
          Audio: "Hi-Res"
        }
      },


      {
        id: 9, name: "Motorola Edge", price: 500, category: "phones",
        img: "https://cdn.comfy.ua/media/catalog/product/cache/5/image/600x/9df78eab33525d08d6e5fb8d27136e95/0/v/0veg5y4aeufycq5soj0hy9vgxn6op9585371.jpg",
        desc: "Modern phone with curved display.",
        specs: {
          Brand: "Motorola",
          Display: "OLED",
          Performance: "Smooth"
        }
      },

      {
        id: 10, name: "Asus ROG Phone", price: 1100, category: "phones",
        img: "https://content2.rozetka.com.ua/goods/images/big/609014019.jpg",
        desc: "Powerful gaming smartphone with cooling system.",
        specs: {
          Brand: "Asus",
          Performance: "Gaming",
          Cooling: "Advanced"
        }
      },
      {
        id: 11, name: "T-shirt", price: 125, category: "clothes",
        img: "https://assetmanagerpim-res.cloudinary.com/images/w_450/q_90/970d213c54764c0f9a2daf150099f6a7_9366/IA4846_01_laydown.WebP",
        desc: "High quality product",
        specs: {
          Brand: "Adidas",
          Warranty: "12 months",
          Quality: "Premium"
        }
      },
      {
        id: 12, name: "Hoodie", price: 60, category: "clothes",
        img: "https://hourscollection.com/cdn/shop/files/DropShoulderHoodie-Grey-productphoto_1.png?v=1762197948&width=2048",
        desc: "Comfortable hoodie perfect for everyday wear.",
        specs: {
          Brand: "Modern",
          Material: "Cotton",
          Style: "Casual"
        }
      },
      {
        id: 13, name: "Jeans", price: 70, category: "clothes",
        img: "https://ksubi.co.nz/cdn/shop/files/JEAN_LO_RIDER_AUTHETIC_1125_2000x.jpg?v=1763417900",
        desc: "Stylish jeans perfect for everyday wear.",
        specs: {
          Brand: "Modern",
          Material: "Denim",
          Fit: "Slim"
        }
      },
      {
        id: 14, name: "Jacket", price: 120, category: "clothes",
        img: "https://www.everlane.com/cdn/shop/files/e87a1ab5_9840.jpg?v=1753929826",
        desc: "Warm and stylish jacket for cold weather.",
        specs: {
          Brand: "Modern",
          Material: "Polyester",
          Season: "Winter"
        }
      },
      {
        id: 15, name: "Sneakers", price: 100, category: "clothes",
        img: "https://sportano.ua/img/986c30c27a3d26a3ee16c136f92f4ff5/1/9/196969412135_23-jpg/krosivki-zhinochi-nike-initiator-white-white-black-metallic-silver-1307219.jpg",
        desc: "Comfortable sneakers perfect for sports and everyday use.",
        specs: {
          Brand: "Nike",
          Material: "Textile",
          Comfort: "High"
        }
      },
      {
        id: 16, name: "Cap", price: 20, category: "clothes",
        img: "https://gard.com.ua/image/cache/catalog/image/cache/catalog/shop/products/67bc4198-0c64-11ef-80d6-ba4fdc50ab5f-930x1240.webp",
        desc: "Stylish cap for everyday casual wear.",
        specs: {
          Brand: "Modern",
          Material: "Cotton",
          Style: "Casual"
        }
      },
      {
        id: 17, name: "Sweater", price: 50, category: "clothes",
        img: "https://m.media-amazon.com/images/I/61jYaoKvuJL._AC_UY1000_.jpg",
        desc: "Warm and cozy sweater perfect for холодну погоду.",
        specs: {
          Brand: "Modern",
          Material: "Wool",
          Season: "Winter"
        }
      },
      {
        id: 19, name: "Dress", price: 80, category: "clothes",
        img: "https://st.depositphotos.com/1807424/51573/i/450/depositphotos_515738066-stock-photo-front-view-excellent-flare-dress.jpg",
        desc: "Elegant dress perfect for special occasions.",
        specs: {
          Brand: "Modern",
          Material: "Silk",
          Style: "Elegant"
        }
      },

      {
        id: 21, name: "Teddy Bear", price: 25, category: "toys",
        img: "https://content2.rozetka.com.ua/goods/images/big/464524843.jpg",
        desc: "Soft and cute teddy bear for kids.",
        specs: {
          Brand: "KidsToy",
          Material: "Plush",
          Safety: "Safe for children"
        }
      },

      {
        id: 22, name: "Lego Set", price: 80, category: "toys",
        img: "https://cdn.27.ua/original/bf/6d/8503149_1.jpeg",
        desc: "Creative building set for imagination and fun.",
        specs: {
          Brand: "LEGO",
          Pieces: "500+",
          Age: "6+"
        }
      },

      {
        id: 23, name: "Toy Car", price: 20, category: "toys",
        img: "https://resteq.ua/image/cache/catalog/0_product/1149868154/avtomobil-bliskavka-makkvin-iz-m-f-cars-resteq-inertsiyna-mashinka-lightning-mcqueen-mashinki-tachki_1-700x700.jpg",
        desc: "Fast toy car for exciting play.",
        specs: {
          Brand: "Cars",
          Type: "Inertia",
          Material: "Plastic"
        }
      },

      {
        id: 25, name: "Puzzle", price: 15, category: "toys",
        img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSU24nxIZSAXaXXhTS3uhvJiNSezD_ev025bAHXdIjYdWp-5AqpLjB-4z14XwFOJqHOe_8kvjOnR7OIbdMrEkToEVFC0KC_Tms8i_LQi101-jGKvAV6GbCt7XqJnqXvonFXSv5as1IiTQ&usqp=CAc",
        desc: "Challenging puzzle for brain training.",
        specs: {
          Brand: "PuzzleCo",
          Pieces: "1000",
          Age: "10+"
        }
      },
      {
        id: 31, name: "Smart Watch", price: 150, category: "gadgets",
        img: "https://content.rozetka.com.ua/goods/images/original/348246485.jpg",
        desc: "Smart watch with fitness tracking and notifications.",
        specs: {
          Display: "1.5 AMOLED",
          Battery: "5 days",
          Features: "Heart rate, Steps"
        }
      },

      {
        id: 32, name: "AirPods", price: 200, category: "gadgets",
        img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSI9P0zktuThzhLN6_nROsiWIdA5r58MMMBshGLesKcbasmyfP1EMikehxQafmtMqpo1K7igfuDJdUk7CyuYnnUDoB4WjRwgv36eJi1Gxo9qDHhrmkughr8Ud3ZHPiP-UukxZ4oMQ&usqp=CAc",
        desc: "Wireless earbuds with high-quality sound.",
        specs: {
          Battery: "24h",
          Connectivity: "Bluetooth",
          NoiseCanceling: "Yes"
        }
      },

      {
        id: 33, name: "Tablet", price: 400, category: "gadgets",
        img: "https://i5.walmartimages.com/asr/71860405-908c-444b-a995-ff14a78d0735.e6454df425705a88b5929fef0e9e0782.jpeg",
        desc: "Portable tablet for work and entertainment.",
        specs: {
          Display: "10 inch",
          Storage: "128GB",
          Battery: "7000mAh"
        }
      },

      {
        id: 34, name: "Laptop", price: 1200, category: "gadgets",
        img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQRhkszzU48Ep7l_8ECr-empyBjuHsIi-gHYo3dXQOfucF93vVp6SVOCD587dAa4OkOLG2TIFYCRvMXHZRIt1lM7vra3bgu3jP5hJRHQ5myh1_6PQal5qTac4KGLvmqCW0s0CTwUGHpoQ&usqp=CAc",
        desc: "Powerful laptop for work and gaming.",
        specs: {
          CPU: "Intel i7",
          RAM: "16GB",
          Storage: "512GB SSD"
        }
      },

      {
        id: 35, name: "Keyboard", price: 80, category: "gadgets",
        img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcR9tRRXxtbdxmFs3dVsm8CXPQ7XjIKKlxVMkHtVdX4tdWewTRlp9Edp73wWUhctGwX4Y2Jv6z4J0o2hCvOWhbWcP3v1Im2R7c3c9mEnHpwyYs99ZyKH1srndzoiBxyGiAbzFDM_qFFNdQ&usqp=CAc",
        desc: "Comfortable keyboard for everyday use.",
        specs: {
          Type: "Mechanical",
          Backlight: "Yes",
          Connection: "USB"
        }
      },



    ];

    function createCart() {
      let items = JSON.parse(localStorage.getItem("cart")) || [];
      count.innerText = items.length;

      return {
        add(p) { items.push(p); localStorage.setItem("cart", JSON.stringify(items)); count.innerText = items.length; },
        remove(i) { items.splice(i, 1); localStorage.setItem("cart", JSON.stringify(items)); count.innerText = items.length; },
        get() { return items; },
        clear() { items = []; localStorage.setItem("cart", "[]"); count.innerText = 0; }
      }
    }

    const cartManager = createCart();

    function show(id) {
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById(id).classList.add('active');
    }

    async function openCategory(cat) {
      show('productsScreen');

      const productsBox = document.getElementById("products"); // 🔥 ДОДАЙ ЦЕ
      productsBox.innerHTML = "Loading...";

      const filtered = products.filter(p => p.category === cat);
      const result = await asyncMap(filtered, p => p);

      productsBox.innerHTML = "";

      result.forEach(p => {
        productsBox.innerHTML += `
      <div class="product">
        <img src="${p.img}">
        <h4>${p.name}</h4>
        <p>$${p.price}</p>
        <button onclick='openProduct(${JSON.stringify(p)})'>View</button>
      </div>
    `;
      });
    }
    async function showStreamProducts() {
      for await (let p of productStream(products.slice(0, 5))) {
        console.log("Stream product:", p.name);
      }
    }

    showStreamProducts();

    function openProduct(p) {
      show('productPage');

      productPageContent.innerHTML = `

  <div class="product-images">
    <img id="mainImage" src="${p.img}">

    <div class="gallery">
      <img src="${p.img}" onclick="changeImage(this.src)">
      <img src="${p.img}" onclick="changeImage(this.src)">
      <img src="${p.img}" onclick="changeImage(this.src)">
    </div>
  </div>

 <div class="product-info" style="position:relative;">

    <span class="wishlist"
      onclick='toggleWishlist(this, ${JSON.stringify(p)})'>
      ${wishlist.some(i => i.id === p.id) ? "❤️" : "🤍"}
    </span>

    <h2>${p.name}</h2>
    <div class="rating">★★★★★</div>
    <h3>$${p.price}</h3>

    <button onclick='app.add(${JSON.stringify(p)})'>🛒 Add to cart</button>

    <p>${p.desc || "No description"}</p>

    <div class="specs">
      ${p.specs
          ? Object.entries(p.specs).map(([k, v]) => `
            <div><span>${k}</span><b>${v}</b></div>
          `).join('')
          : ''
        }
    </div>
  </div>

`;
    }
    function changeImage(src) {
      document.getElementById("mainImage").src = src;
    }
    function showToast(text) {
      toast.innerText = text;
      toast.style.opacity = 1;
      setTimeout(() => toast.style.opacity = 0, 2000);
    }
    function calcTotal(items) {
      return items.reduce((sum, item) => sum + item.price, 0);
    }

    function log(fn) {
      return async function (...args) {
        console.log("start");
        const result = await fn.apply(this, args);
        console.log("finish");
        return result;
      };
    }
    const app = {
      cart: cartManager,

      add(p) {
        this.cart.add(p);

        emitter.emit("cart:add", p);

        showToast("Added to cart 🛒");
      },

      render() {
        show('cart');
        cartItems.innerHTML = "";

        const items = this.cart.get();

        if (items.length === 0) {
          cartItems.innerHTML = "<p>Your cart is empty 😢</p>";
          return;
        }




        items.forEach((p, i) => {
          cartItems.innerHTML += `
      <div class="cart-card">

        <img src="${p.img}">

        <div class="cart-info">
          <h4>${p.name}</h4>
          <p>$${p.price}</p>

          <button onclick="app.remove(${i})">❌ Remove</button>
        </div>

      </div>
    `;
        });

        const total = calcTotal(items);

        cartItems.innerHTML += `
    <div class="cart-total">
      Total: $${total}
    </div>
  `;
      },

      remove(i) {
        this.cart.remove(i);
        this.render();
      },

      async order() {
        if (!name.value || !phone.value || !address.value) {
          alert("Fill all fields");
          return;
        }
        await new Promise(r => setTimeout(r, 1000));
        alert("Order placed!");
        this.cart.clear();
        this.render();
        show('home');
      }
    };
    app.order = log(app.order);

    function renderHot() {
      hot.innerHTML = "";
      products.slice(0, 6).forEach(p => {
        hot.innerHTML += `
      <div class="product">

        <span class="wishlist"
          onclick='toggleWishlist(this, ${JSON.stringify(p)})'>
          ${wishlist.some(i => i.id === p.id) ? "❤️" : "🤍"}
        </span>

        <img src="${p.img}">
        <h4>${p.name}</h4>
        <p>$${p.price}</p>

        <button onclick='openProduct(${JSON.stringify(p)})'>View</button>

      </div>
    `;
      });
    }

    function* gen() {
      const colors = ["#6c5cff", "#ff6b6b", "#00c9a7"];
      let i = 0;

      while (true) {
        yield colors[i++ % colors.length];
      }
    }

    const iterator = gen();

    setInterval(() => {
      const color = iterator.next().value;

      document.querySelectorAll(".cat").forEach(cat => {
        cat.style.boxShadow = `0 0 25px ${color}`;
      });
    }, 700);
    function changeImg(src) {
      document.getElementById("mainImage").src = src;
    }
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    function toggleWishlist(el, product) {
      const index = wishlist.findIndex(i => i.id === product.id);

      if (index === -1) {
        wishlist.push(product);
        el.innerText = "❤️";
      } else {
        wishlist.splice(index, 1);
        el.innerText = "🤍";
      }

      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      document.getElementById("favCount").innerText = wishlist.length;
    }
    function openWishlist() {
      show('wishlistPage');
      renderWishlist();
    }

    function renderWishlist() {
      const box = document.getElementById("wishlistItems");
      box.innerHTML = "";

      if (wishlist.length === 0) {
        box.innerHTML = "<p>Nothing here yet 😢</p>";
        return;
      }

      wishlist.forEach(p => {
        box.innerHTML += `
      <div class="product">

        <span class="wishlist"
          onclick='toggleWishlist(this, ${JSON.stringify(p)})'>
          ❤️
        </span>

        <img src="${p.img}">
        <h4>${p.name}</h4>
        <p>$${p.price}</p>

        <button onclick='openProduct(${JSON.stringify(p)})'>View</button>

      </div>
    `;
      });

    }
    class Emitter {
      constructor() {
        this.events = {};
      }

      on(event, fn) {
        if (!this.events[event]) this.events[event] = [];
        this.events[event].push(fn);
      }

      emit(event, data) {
        (this.events[event] || []).forEach(fn => fn(data));
      }
      off(event, fn) {
        this.events[event] =
          (this.events[event] || []).filter(f => f !== fn);
      }
    }

    const emitter = new Emitter();
    function memoize(fn, limit = 5) {
      const cache = new Map();

      return function (...args) {
        const key = JSON.stringify(args);

        if (cache.has(key)) {
          const value = cache.get(key);
          cache.delete(key);
          cache.set(key, value);
          return value;
        }

        const result = fn(...args);

        if (cache.size >= limit) {
          const firstKey = cache.keys().next().value;
          cache.delete(firstKey);
        }

        cache.set(key, result);
        return result;
      };
    }
    class PriorityQueue {
      constructor() {
        this.items = [];
      }

      enqueue(item, priority) {
        this.items.push({ item, priority, time: Date.now() });
      }

      dequeue(type = "highest") {
        if (type === "highest")
          return this.items.sort((a, b) => b.priority - a.priority).shift();

        if (type === "lowest")
          return this.items.sort((a, b) => a.priority - b.priority).shift();

        if (type === "oldest")
          return this.items.shift();

        if (type === "newest")
          return this.items.pop();
      }
      peek(type = "highest") {
        if (type === "highest")
          return [...this.items].sort((a, b) => b.priority - a.priority)[0];

        if (type === "lowest")
          return [...this.items].sort((a, b) => a.priority - b.priority)[0];

        if (type === "oldest")
          return this.items[0];

        if (type === "newest")
          return this.items[this.items.length - 1];
      }

    }

    function asyncMap(arr, fn) {
      return new Promise(resolve => {
        let result = [];
        let done = 0;

        arr.forEach((item, i) => {
          setTimeout(() => {
            result[i] = fn(item);
            done++;

            if (done === arr.length) resolve(result);
          }, 300);
        });
      });
    }
    function asyncMapCallback(arr, fn, cb) {
      let result = [];
      let done = 0;

      arr.forEach((item, i) => {
        setTimeout(() => {
          result[i] = fn(item);
          done++;

          if (done === arr.length) cb(result);
        }, 300);
      });
    }
    async function* productStream(list) {
      for (let item of list) {
        await new Promise(r => setTimeout(r, 200));
        yield item;
      }
    }
    class AuthProxy {
      constructor(token) {
        this.token = token;
      }

      async fetch(url) {
        return fetch(url, {
          headers: {
            Authorization: `Bearer ${this.token}`
          }
        });
      }
    }
    function* gen() {
      const colors = ["#6c5cff", "#ff6b6b", "#00c9a7"];
      let i = 0;

      while (true) {
        yield colors[i++ % colors.length];
      }
    }

    const it = gen();

