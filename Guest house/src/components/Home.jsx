import React from "react";
import { Link } from "react-router-dom";
import Footer from "../Footer";

function Home() {
  return (
    <div>
      <div className="home-content">
        <h1>Welcome to Guleria Guest House</h1>
        <p>Enjoy luxury, comfort, and peace — all in one place.</p>
        <Link to="/booking">
          <button>Book Now</button>
        </Link>
      </div>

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

      <section class="facilities">
        <h2>🏡 Our Facilities & Services</h2>
        <p>
          We provide all essential comforts to make your stay relaxing and
          enjoyable.
        </p>

        <div class="facility-list">
          <div class="facility-item">
            <img
              src="https://cdn-icons-png.flaticon.com/512/743/743007.png"
              alt="Car Service"
            />
            <div>
              <h3>Car Rental Service</h3>
              <p>
                Explore the city with our reliable and comfortable car rental
                options.
              </p>
            </div>
          </div>

          <div class="facility-item">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2921/2921822.png"
              alt="Food Service"
            />
            <div>
              <h3>In-Room Dining</h3>
              <p>
                Enjoy freshly prepared meals delivered straight to your room
                anytime.
              </p>
            </div>
          </div>

          <div class="facility-item">
            <img
              src="https://img.freepik.com/free-vector/hand-drawn-flat-design-swimming-logo_23-2149360968.jpg"
              alt="Swimming Pool"
            />
            <div>
              <h3>Swimming Pool</h3>
              <p>
                Cool off and relax in our clean, well-maintained swimming pool.
              </p>
            </div>
          </div>

          <div class="facility-item">
            <img
              src="https://img.freepik.com/free-vector/travel-logo-template_23-2149705476.jpg"
              alt="Tour Guide"
            />
            <div>
              <h3>Tour Guide</h3>
              <p>
                Our friendly local guides will help you explore the best nearby
                attractions.
              </p>
            </div>
          </div>

          <div class="facility-item">
            <img
              src="https://media.istockphoto.com/id/1150768232/vector/free-parking-sign-with-car-icon.jpg?s=612x612&w=0&k=20&c=fPwluKpWRJX7d6C2yPtngTaBtbH0W8MWbCFg1L9V5rs="
              alt="Parking"
            />
            <div>
              <h3>Free Car Parking</h3>
              <p>
                Spacious and secure parking available for all guests, free of
                charge.
              </p>
            </div>
          </div>

          <div class="facility-item">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
              alt="Food Delivery"
            />
            <div>
              <h3>Free Food Delivery</h3>
              <p>
                Enjoy complimentary food delivery service from our in-house
                kitchen.
              </p>
            </div>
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

      {/* 
      <!-- 🌍 Trending Destinations Section --> */}
      <section class="destinations">
        <h2>🌴 Trending Destinations</h2>
        <p>
          Explore the most beautiful and loved travel spots our guests
          recommend!
        </p>

        <div class="dest-container">
          <div class="dest-card">
            <img
              src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/3e/36/95/baga-sea-beach.jpg?w=800&h=-1&s=1"
              alt="Goa Beach"
            />
            <h3>Goa</h3>
            <p>Golden beaches, vibrant nightlife, and peaceful sunsets.</p>
          </div>

          <div class="dest-card">
            <img
              src="https://c.ndtvimg.com/2025-01/tuhgraag_shimla_625x300_31_January_25.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=738"
              alt="Shimla Hills"
            />
            <h3>Shimla</h3>
            <p>Serene mountains and colonial charm of the Himalayas.</p>
          </div>

          <div class="dest-card">
            <img
              src="https://www.worldtribune.org/wp-content/uploads/sites/2/2024/01/GettyImages-1191232894.jpg"
              alt="Jaipur Palace"
            />
            <h3>Jaipur</h3>
            <p>Explore royal palaces and colorful streets of the Pink City.</p>
          </div>

          <div class="dest-card">
            <img
              src="https://static.toiimg.com/thumb/msid-116566039,width-748,height-499,resizemode=4,imgsize-97584/.jpg"
              alt="Kerala Backwaters"
            />
            <h3>Kerala</h3>
            <p>
              Experience God’s own country with lush greenery and backwaters.
            </p>
          </div>

          <div class="dest-card">
            <img
              src="https://imagedelivery.net/y9EHf1toWJTBqJVsQzJU4g/www.indianholiday.com/2025/06/manali-picnic-spot.jpg/w=750,h=500"
              alt="Manali Hills"
            />
            <h3>Manali</h3>
            <p>Adventure, snow peaks, and the charm of the Himalayas.</p>
          </div>

          <div class="dest-card">
            <img
              src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/30/8e/f1/66/hotel-facade.jpg?w=900&h=-1&s=1"
              alt="Udaipur Lakes"
            />
            <h3>Udaipur</h3>
            <p>Romantic lakes, royal palaces, and beautiful heritage views.</p>
          </div>

          <div class="dest-card">
            <img
              src="https://himalayanoutback.com/wp-content/uploads/2022/04/Interesting-Facts-About-Rishikesh.jpg"
              alt="Rishikesh"
            />
            <h3>Rishikesh</h3>
            <p>Yoga capital of the world, by the holy Ganga river.</p>
          </div>

          <div class="dest-card">
            <img
              src="https://grandholidayparkvacation.com/uploads/62208357b184e_1646297943.jpg"
              alt="Ladakh Mountains"
            />
            <h3>Ladakh</h3>
            <p>High-altitude desert with stunning monasteries and passes.</p>
          </div>
        </div>
      </section>

      <section id="destinations" className="destinations">
        <h2>Top Destinations</h2>
        <div className="destination-container">
          <div className="destination-card">
            <img
              src="https://i.pinimg.com/originals/2b/85/e2/2b85e2980dd110fd1fb5a596723aa9ec.jpg"
              alt="Beach View"
            />
            <h3>Goa Beach</h3>
          </div>

          <div className="destination-card">
            <img
              src="https://dotravelling.com/wp-content/uploads/2025/06/tpkg-manalitour.jpg"
              alt="Mountain View"
            />
            <h3>Manali Hills</h3>
          </div>

          <div className="destination-card">
            <img
              src="https://as2.ftcdn.net/jpg/03/52/65/51/1000_F_352655156_0jvubq56C4Lx7r5INfwsN19qA5q5Erw5.jpg"
              alt="City View"
            />
            <h3>Mumbai Skyline</h3>
          </div>

          <div className="destination-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXOtoRGw7dZj5S-mFpgQj16JK1nWYmq1hRv37ZNfFZQd0xabB1mshf2JukpbBUelbFJbc&usqp=CAU"
              alt="Lake View"
            />
            <h3>Nainital Lake</h3>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
