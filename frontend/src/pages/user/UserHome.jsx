import { useEffect, useState } from "react";
import CategorySections from "./CategorySections";


import banner2 from "../../assets/banners/banner2.jpg";
import banner3 from "../../assets/banners/banner3.jpg";
import banner4 from "../../assets/banners/banner4.jpg";
import banner5 from "../../assets/banners/banner5.png";
function UserHome({ user }) {

  const banners = [

    banner2,
    banner3,
    banner4,
    banner5,

  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrent((old) => (old + 1) % banners.length);

    }, 3500);

    return () => clearInterval(interval);

  }, []);

  return (

    <main className="home-page">

      <section className="hero-slider">

        {banners.map((banner, index) => (

          <img
            key={index}
            src={banner}
            alt=""
            className={current === index ? "active" : ""}
          />

        ))}

        <button
          className="prev-btn"
          onClick={() =>
            setCurrent(
              current === 0
                ? banners.length - 1
                : current - 1
            )
          }
        >
          ❮
        </button>

        <button
          className="next-btn"
          onClick={() =>
            setCurrent(
              (current + 1) % banners.length
            )
          }
        >
          ❯
        </button>

        <div className="hero-dots">

          {banners.map((_, index) => (

            <span
              key={index}
              className={
                current === index ? "active-dot" : ""
              }
              onClick={() => setCurrent(index)}
            />

          ))}

        </div>

      </section>

      <CategorySections user={user}/>

    </main>

  );
}

export default UserHome;