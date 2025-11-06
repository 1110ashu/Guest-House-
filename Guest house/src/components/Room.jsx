import React from "react";
import { Link } from "react-router-dom";
import Footer from "../Footer";

function Rooms() {
  return (
    <div>
      <section id="rooms" className="rooms">
        <h2>Our Rooms</h2>
        <div className="room-container">
          <div className="room-card">
            <img
              src="https://www.thelalit.com/wp-content/uploads/2024/09/deluxe-room-twin-kolkata.jpg"
              alt="Deluxe Room"
            />
            <h3>Deluxe Room</h3>
            <p>Spacious and cozy with modern interiors.</p>
          </div>

          <div className="room-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgtlAIpCQmrlJbu4j9EVdEImjib0nlEhaLVQ&s"
              alt="Luxury Suite"
            />
            <h3>Luxury Suite</h3>
            <p>Experience premium comfort and elegance.</p>
          </div>

          <div className="room-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXbmDz5bWJEWneTTAcFSEDnrPcgfX861vsUQ&s"
              alt="Standard Room"
            />
            <h3>Standard Room</h3>
            <p>Comfortable and affordable stay with essential amenities.</p>
          </div>
        </div>
      </section>

      {/* <!-- 💸 Deals for the Weekend Section --> */}
      <section class="deals">
        <h2>💸 Deals for the Weekend</h2>
        <p>
          Grab our best weekend offers — limited-time deals for your perfect
          getaway!
        </p>

        <div class="deal-container">
          <div class="deal-card">
            <img
              src="https://www.thelalit.com/wp-content/uploads/2024/09/deluxe-room-twin-kolkata.jpg"
              alt="Deluxe Room"
            />
            <div class="deal-info">
              <h3>Deluxe Room</h3>
              <p class="price">
                <span class="old">₹7,500</span> ₹5,999 / night
              </p>
              <p>Comfortable and modern stay with a beautiful city view.</p>
              <Link to="/booking">
                <button>Book Now</button>
              </Link>
            </div>
          </div>

          <div class="deal-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgtlAIpCQmrlJbu4j9EVdEImjib0nlEhaLVQ&s"
              alt="Luxury Suite"
            />
            <div class="deal-info">
              <h3>Luxury Suite</h3>
              <p class="price">
                <span class="old">₹10,000</span> ₹7,999 / night
              </p>
              <p>Elegant suite with jacuzzi and private balcony view.</p>
              <Link to="/booking">
                <button>Book Now</button>
              </Link>
            </div>
          </div>

          <div class="deal-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcanekgL4nrwduusXtUzrJTOqrCJg-gGKCIQ&s"
              alt="Superior Room"
            />
            <div class="deal-info">
              <h3>Superior Room</h3>
              <p class="price">
                <span class="old">₹6,500</span> ₹4,999 / night
              </p>
              <p>Modern interiors and king-size comfort at a great price.</p>
              <Link to="/booking">
                <button>Book Now</button>
              </Link>
            </div>
          </div>

          <div class="deal-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS69RrInVvR65VRSwASGA5g2Ae3ga7oxLlvSw&s"
              alt="Family Room"
            />
            <div class="deal-info">
              <h3>Family Room</h3>
              <p class="price">
                <span class="old">₹8,000</span> ₹6,199 / night
              </p>
              <p>Perfect for families — extra space and homely comfort.</p>
              <Link to="/booking">
                <button>Book Now</button>
              </Link>
            </div>
          </div>

          <div class="deal-card">
            <img
              src="https://assets.simplotel.com/simplotel/image/upload/x_0,y_48,w_902,h_507,r_0,c_crop,q_80,fl_progressive/w_900,f_auto,c_fit/davanam-sarovar-portico-suites-bangalore---sarovar/Premium_Rooms_Davanam_Sarovar_Portico_Bangalore_5_prnbfu?1760054400103"
              alt="Premium Suite"
            />
            <div class="deal-info">
              <h3>Premium Suite</h3>
              <p class="price">
                <span class="old">₹12,000</span> ₹9,499 / night
              </p>
              <p>Exclusive decor, sea view, and complimentary breakfast.</p>
              <Link to="/booking">
                <button>Book Now</button>
              </Link>
            </div>
          </div>

          <div class="deal-card">
            <img
              src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/676472704.jpg?k=ad02d6b7cbd3e1215eebb33249fb1da71fbb4b99e2ab10432d97018337be509c&o=&hp=1"
              alt="Budget Room"
            />
            <div class="deal-info">
              <h3>Budget Room</h3>
              <p class="price">
                <span class="old">₹4,000</span> ₹2,999 / night
              </p>
              <p>Affordable comfort with all essential amenities.</p>
              <Link to="/booking">
                <button>Book Now</button>
              </Link>
            </div>
          </div>

          <div class="deal-card">
            <img src="https://www.theleela.com/prod/content/assets/aio-banner/dekstop/Presidential%20Suite_1920x950_1.webp?VersionId=7XsPIjLUiAPU6FEACetzWw7Qce75DZ1o" />
            <div class="deal-info">
              <h3>Presidential Suite</h3>
              <p class="price">
                <span class="old">₹18,000</span> ₹14,499 / night
              </p>
              <p>Luxury redefined — jacuzzi, lounge, and private terrace.</p>
              <Link to="/booking">
                <button>Book Now</button>
              </Link>
            </div>
          </div>

          <div class="deal-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIf3d5vlnYIa1e0ySv7qbeYErJ-ve4Ubl1-A&s"
              alt="Pool View Room"
            />
            <div class="deal-info">
              <h3>Pool View Room</h3>
              <p class="price">
                <span class="old">₹8,500</span> ₹6,499 / night
              </p>
              <p>Wake up to a poolside view and morning breakfast buffet.</p>
              <Link to="/booking">
                <button>Book Now</button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Rooms;
