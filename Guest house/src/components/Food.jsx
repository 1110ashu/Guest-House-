import React, { useState } from "react";
import Footer from "../Footer";

function Food() {

  const [orders, setOrders] = useState({});

  const increaseQty = (name, price) => {
    setOrders((prev) => ({
      ...prev,
      [name]: {
        price,
        quantity: prev[name] ? prev[name].quantity + 1 : 1,
      },
    }));
  };

  const decreaseQty = (name) => {
    setOrders((prev) => {
      if (!prev[name]) return prev;

      if (prev[name].quantity <= 1) {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      }

      return {
        ...prev,
        [name]: {
          ...prev[name],
          quantity: prev[name].quantity - 1,
        },
      };
    });
  };

  const getQty = (name) => orders[name]?.quantity || 0;

  const getTotal = () =>
    Object.values(orders).reduce(
      (sum, i) => sum + i.price * i.quantity,
      0
    );

  return (
    <section className="food-page">

      {/* ===== HERO ===== */}
      <div className="food-hero">
        <h1>Delicious Dining Experience</h1>
        <p>Fresh, flavorful, and made with love — enjoy every bite at our guest house restaurant.</p>
      </div>

      {/* ===== ABOUT ===== */}
      <div className="food-about">
        <h2>About Our Food Service</h2>
        <p>
          Our kitchen offers a wide variety of cuisines — from traditional Indian dishes 
          to authentic Chinese flavors. Every meal is prepared by professional chefs using 
          the freshest ingredients. Choose <strong>self-service</strong> or enjoy
          <strong> free room delivery</strong>.
        </p>
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          alt="Dining Area"
        />
      </div>

      {/* ===== MENU ===== */}
      <div className="menu-section">
        <h2>Our Signature Menu</h2>
        <p className="menu-intro">Tap + to add items to your order.</p>

        <div className="menu-grid">

          {/* VEG */}
          <div className="menu-block">
            <h3>🥗 Vegetarian Delights</h3>

            {/* ITEM */}
            <div className="menu-item">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQRQMKHs5qBBmBwVN6e7UTPlt3PpK2c6T8XA&s" alt="" />
              <div className="menu-info">
                <h4>Paneer Butter Masala <span>₹250</span></h4>
                <p>Rich and creamy curry with soft paneer cubes.</p>
              </div>
              
              <div className="btn-box">
                {getQty("Paneer Butter Masala") === 0 ? (
                  <button className="add-btn" onClick={() => increaseQty("Paneer Butter Masala", 250)}>
                    Add
                  </button>
                ) : (
                  <div className="qty-controller">
                    <button onClick={() => decreaseQty("Paneer Butter Masala")}>-</button>
                    <span>{getQty("Paneer Butter Masala")}</span>
                    <button onClick={() => increaseQty("Paneer Butter Masala", 250)}>+</button>
                  </div>
                )}
              </div>  
            </div>

            <div className="menu-item">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4kLMn_YJz4DEPNat_gUTF_QWOxqKiIRWMQw&s" alt="" />
              <div className="menu-info">
                <h4>Dal Tadka <span>₹180</span></h4>
                <p>Classic yellow lentils with spicy tadka.</p>
              </div>

              <div className="btn-box">
                {getQty("Dal Tadka") === 0 ? (
                  <button className="add-btn" onClick={() => increaseQty("Dal Tadka", 180)}>Add</button>
                ) : (
                  <div className="qty-controller">
                    <button onClick={() => decreaseQty("Dal Tadka")}>-</button>
                    <span>{getQty("Dal Tadka")}</span>
                    <button onClick={() => increaseQty("Dal Tadka", 180)}>+</button>
                  </div>
                )}
              </div> 
            </div>

            <div className="menu-item">
              <img src="https://www.madhuseverydayindian.com/wp-content/uploads/2022/11/easy-vegetable-biryani.jpg" alt="" />
              <div className="menu-info">
                <h4>Veg Biryani <span>₹220</span></h4>
                <p>Fragrant rice with garden-fresh vegetables.</p>
              </div>
              <div className="btn-box">
                {getQty("Veg Biryani") === 0 ? (
                  <button className="add-btn" onClick={() => increaseQty("Veg Biryani", 220)}>Add</button>
                ) : (
                  <div className="qty-controller">
                    <button onClick={() => decreaseQty("Veg Biryani")}>-</button>
                    <span>{getQty("Veg Biryani")}</span>
                    <button onClick={() => increaseQty("Veg Biryani", 220)}>+</button>
                  </div>
                )}
              </div>
             
            </div>
          </div>

          {/* NON-VEG */}
          <div className="menu-block">
            <h3>🍗 Non-Veg Specials</h3>

            <div className="menu-item">
              <img src="https://images.unsplash.com/photo-1562967914-608f82629710" alt="" />
              <div className="menu-info">
                <h4>Butter Chicken <span>₹320</span></h4>
                <p>Juicy chicken cooked in creamy tomato gravy.</p>
              </div>
              <div className="btn-box">
                {getQty("Butter Chicken") === 0 ? (
                  <button className="add-btn" onClick={() => increaseQty("Butter Chicken", 320)}>Add</button>
                ) : (
                  <div className="qty-controller">
                    <button onClick={() => decreaseQty("Butter Chicken")}>-</button>
                    <span>{getQty("Butter Chicken")}</span>
                    <button onClick={() => increaseQty("Butter Chicken", 320)}>+</button>
                  </div>
                )}
              </div>
            </div>

            <div className="menu-item">
              <img src= "https://png.pngtree.com/thumb_back/fh260/background/20240328/pngtree-mutton-biryani-meal-in-a-plate-on-table-image_15645442.jpg" alt="" />
              <div className="menu-info">
                <h4>Mutton Biryani <span>₹350</span></h4>
                <p>Slow-cooked rice layered with tender mutton.</p>
              </div>
              <div className="btn-box">
                {getQty("Mutton Biryani") === 0 ? (
                  <button className="add-btn" onClick={() => increaseQty("Mutton Biryani", 350)}>Add</button>
                ) : (
                  <div className="qty-controller">
                    <button onClick={() => decreaseQty("Mutton Biryani")}>-</button>
                    <span>{getQty("Mutton Biryani")}</span>
                    <button onClick={() => increaseQty("Mutton Biryani", 350)}>+</button>
                  </div>
                )}
              </div>
              
            </div>

            <div className="menu-item">
              <img src="https://vaya.in/recipes/wp-content/uploads/2018/04/Kerala-Fish-Curry.jpg" alt="" />
              <div className="menu-info">
                <h4>Fish Curry <span>₹280</span></h4>
                <p>Fresh fish simmered in spicy coconut gravy.</p>
              </div>
              <div className="btn-box">
                {getQty("Fish Curry") === 0 ? (
                  <button className="add-btn" onClick={() => increaseQty("Fish Curry", 280)}>Add</button>
                ) : (
                  <div className="qty-controller">
                    <button onClick={() => decreaseQty("Fish Curry")}>-</button>
                    <span>{getQty("Fish Curry")}</span>
                    <button onClick={() => increaseQty("Fish Curry", 280)}>+</button>
                  </div>
                )}
              </div>
              
            </div>
          </div>

          {/* CHINESE */}
          <div className="menu-block">
            <h3>🍜 Chinese Specials</h3>

            <div className="menu-item">
              <img src="https://shwetainthekitchen.com/wp-content/uploads/2020/07/IMG_0100.jpg" alt="" />
              <div className="menu-info">
                <h4>Veg Hakka Noodles <span>₹200</span></h4>
                <p>Stir-fried noodles with fresh veggies.</p>
              </div>
              <div className="btn-box">
                {getQty("Veg Hakka Noodles") === 0 ? (
                  <button className="add-btn" onClick={() => increaseQty("Veg Hakka Noodles", 200)}>Add</button>
                ) : (
                  <div className="qty-controller">
                    <button onClick={() => decreaseQty("Veg Hakka Noodles")}>-</button>
                    <span>{getQty("Veg Hakka Noodles")}</span>
                    <button onClick={() => increaseQty("Veg Hakka Noodles", 200)}>+</button>
                  </div>
                )}
              </div>
              
            </div>

            <div className="menu-item">
              <img src="https://storage.googleapis.com/cscom-2019.appspot.com/uploads/2018/08/Cabbage-Manchurian.jpg" alt="" />
              <div className="menu-info">
                <h4>Veg Manchurian <span>₹210</span></h4>
                <p>Spicy gravy with veggie balls.</p>
              </div>
              <div className="btn-box">
                {getQty("Veg Manchurian") === 0 ? (
                  <button className="add-btn" onClick={() => increaseQty("Veg Manchurian", 210)}>Add</button>
                ) : (
                  <div className="qty-controller">
                    <button onClick={() => decreaseQty("Veg Manchurian")}>-</button>
                    <span>{getQty("Veg Manchurian")}</span>
                    <button onClick={() => increaseQty("Veg Manchurian", 210)}>+</button>
                  </div>
                )}
              </div>
             
            </div>

            <div className="menu-item">
              <img src="https://www.sharmispassions.com/wp-content/uploads/2018/03/chicken-fried-rice7-500x500.jpg" alt="" />
              <div className="menu-info">
                <h4>Chicken Fried Rice <span>₹250</span></h4>
                <p>Rice tossed with soy & chicken.</p>
              </div>
              <div className="btn-box">
                {getQty("Chicken Fried Rice") === 0 ? (
                  <button className="add-btn" onClick={() => increaseQty("Chicken Fried Rice", 250)}>Add</button>
                ) : (
                  <div className="qty-controller">
                    <button onClick={() => decreaseQty("Chicken Fried Rice")}>-</button>
                    <span>{getQty("Chicken Fried Rice")}</span>
                    <button onClick={() => increaseQty("Chicken Fried Rice", 250)}>+</button>
                  </div>
                )}
              </div>
              
            </div>
          </div>

        </div>
      </div>

      {/* ===== ORDER SUMMARY ===== */}
      {Object.keys(orders).length > 0 && (
        <div className="order-list fancy-card">
          <h2>🧾 Your Order Summary</h2>
          <ul>
            {Object.entries(orders).map(([name, item], index) => (
              <li key={index}>
                {index + 1}. {name} × {item.quantity} = ₹{item.quantity * item.price}
              </li>
            ))}
          </ul>
          <h3>Grand Total: ₹{getTotal()}</h3>
        </div>
      )}
      <div className="food-reviews">
        <h2>Customer Reviews</h2>
        <div className="review-container">
          <div className="review">
            <p>
              “Amazing food quality! Chinese noodles and butter chicken were
              superb.”
            </p>
            <h4>⭐⭐⭐⭐⭐ - Ravi Sharma</h4>
          </div>
          <div className="review">
            <p>
              “Loved the Veg Thali. It felt like home food — warm and
              authentic.”
            </p>
            <h4>⭐⭐⭐⭐ - Priya Mehta</h4>
          </div>
          <div className="review">
            <p>“Best Mutton Biryani I’ve ever tasted. Worth every rupee!”</p>
            <h4>⭐⭐⭐⭐⭐ - Karan Singh</h4>
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
}

export default Food;
